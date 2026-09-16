import { getSupabaseClient } from '../auth/authService'
import type { Friend } from '../data/models'

export interface FriendsService {
  getFriends(): Promise<readonly Friend[]>
  getIncomingRequests(): Promise<readonly FriendRequestProfile[]>
  getOutgoingRequests(): Promise<readonly FriendRequestProfile[]>
  searchUsers(query: string): Promise<readonly PublicFriendProfile[]>
  getFriendStatus(userId: string): Promise<FriendStatus>
  sendFriendRequest(userId: string): Promise<void>
  acceptFriendRequest(requestId: string): Promise<void>
  rejectFriendRequest(requestId: string): Promise<void>
  removeFriend(userId: string): Promise<void>
}

export interface PublicFriendProfile { userId: string; username: string; avatar: string }
export interface FriendRequestProfile extends PublicFriendProfile { requestId: string }
export type FriendStatus = 'add' | 'outgoing-pending' | 'incoming-pending' | 'friends'

type ProfileRow = { user_id: string; username: string; avatar: string }
type FriendshipRow = { user_one_id: string; user_two_id: string }
type FriendRequestRow = { id: string; requester_user_id: string; recipient_user_id: string }

const toFriend = (profile: ProfileRow): Friend => ({
  id: profile.user_id,
  name: profile.username,
  username: `@${profile.username}`,
  avatar: profile.avatar,
  online: false,
  preview: '',
  lastActive: '',
})

const profileByIds = async (userIds: readonly string[]) => {
  const { supabase } = await authenticatedClient()
  if (userIds.length === 0) return []
  const { data, error } = await supabase.from('profiles').select('user_id,username,avatar').in('user_id', [...new Set(userIds)])
  if (error) throw new Error('Could not load friend profiles.')
  return (data ?? []) as ProfileRow[]
}

const authenticatedClient = async () => {
  const supabase = getSupabaseClient()
  if (!supabase) throw new Error('Authentication is not configured.')
  const { data } = await supabase.auth.getUser()
  if (!data.user) throw new Error('Please sign in to manage friends.')
  return { supabase, userId: data.user.id }
}

export const friendsService: FriendsService = {
  getFriends: async () => {
    const { supabase, userId } = await authenticatedClient()
    const { data, error } = await supabase.from('friendships').select('user_one_id,user_two_id').or(`user_one_id.eq.${userId},user_two_id.eq.${userId}`)
    if (error) throw new Error('Could not load friends.')
    const friendIds = ((data ?? []) as FriendshipRow[]).map((friendship) => friendship.user_one_id === userId ? friendship.user_two_id : friendship.user_one_id)
    const profiles = await profileByIds(friendIds)
    const profilesById = new Map(profiles.map((profile) => [profile.user_id, profile]))
    return friendIds.flatMap((id) => {
      const profile = profilesById.get(id)
      return profile ? [toFriend(profile)] : []
    })
  },
  getIncomingRequests: async () => {
    const { supabase, userId } = await authenticatedClient()
    const { data, error } = await supabase.from('friend_requests').select('id,requester_user_id,recipient_user_id').eq('recipient_user_id', userId).eq('status', 'pending')
    if (error) throw new Error('Could not load incoming friend requests.')
    const requests = (data ?? []) as FriendRequestRow[]
    const profiles = await profileByIds(requests.map((request) => request.requester_user_id))
    const profilesById = new Map(profiles.map((profile) => [profile.user_id, profile]))
    return requests.flatMap((request) => {
      const profile = profilesById.get(request.requester_user_id)
      return profile ? [{ requestId: request.id, userId: profile.user_id, username: profile.username, avatar: profile.avatar }] : []
    })
  },
  getOutgoingRequests: async () => {
    const { supabase, userId } = await authenticatedClient()
    const { data, error } = await supabase.from('friend_requests').select('id,requester_user_id,recipient_user_id').eq('requester_user_id', userId).eq('status', 'pending')
    if (error) throw new Error('Could not load outgoing friend requests.')
    const requests = (data ?? []) as FriendRequestRow[]
    const profiles = await profileByIds(requests.map((request) => request.recipient_user_id))
    const profilesById = new Map(profiles.map((profile) => [profile.user_id, profile]))
    return requests.flatMap((request) => {
      const profile = profilesById.get(request.recipient_user_id)
      return profile ? [{ requestId: request.id, userId: profile.user_id, username: profile.username, avatar: profile.avatar }] : []
    })
  },
  searchUsers: async (query) => {
    const { supabase, userId } = await authenticatedClient()
    const value = query.trim()
    if (!value) return []
    const { data, error } = await supabase.from('profiles').select('user_id,username,avatar').ilike('username', `%${value}%`).neq('user_id', userId).limit(20)
    if (error) throw new Error('Could not search users.')
    return (data ?? []).map((profile: ProfileRow) => ({ userId: profile.user_id, username: profile.username, avatar: profile.avatar }))
  },
  getFriendStatus: async (otherUserId) => {
    const { supabase, userId } = await authenticatedClient()
    if (otherUserId === userId) return 'add'
    const [userOneId, userTwoId] = [userId, otherUserId].sort()
    const { data: friendship, error: friendshipError } = await supabase.from('friendships').select('user_one_id').eq('user_one_id', userOneId).eq('user_two_id', userTwoId).maybeSingle()
    if (friendshipError) throw new Error('Could not check friendship status.')
    if (friendship) return 'friends'
    const { data: request, error: requestError } = await supabase.from('friend_requests').select('requester_user_id,recipient_user_id').eq('status', 'pending').or(`and(requester_user_id.eq.${userId},recipient_user_id.eq.${otherUserId}),and(requester_user_id.eq.${otherUserId},recipient_user_id.eq.${userId})`).maybeSingle()
    if (requestError) throw new Error('Could not check friend request status.')
    if (!request) return 'add'
    return (request as FriendRequestRow).requester_user_id === userId ? 'outgoing-pending' : 'incoming-pending'
  },
  sendFriendRequest: async (recipientUserId) => {
    const { supabase, userId } = await authenticatedClient()
    if (recipientUserId === userId) throw new Error('You cannot send yourself a friend request.')
    const { error } = await supabase.from('friend_requests').insert({ requester_user_id: userId, recipient_user_id: recipientUserId })
    if (error) throw new Error('Friend request could not be sent.')
  },
  acceptFriendRequest: async (requestId) => {
    const { supabase } = await authenticatedClient()
    const { error } = await supabase.rpc('accept_friend_request', { request_id: requestId })
    if (error) throw new Error('Friend request could not be accepted.')
  },
  rejectFriendRequest: async (requestId) => {
    const { supabase, userId } = await authenticatedClient()
    const { error } = await supabase.from('friend_requests').update({ status: 'rejected' }).eq('id', requestId).eq('recipient_user_id', userId)
    if (error) throw new Error('Friend request could not be rejected.')
  },
  removeFriend: async (friendUserId) => {
    const { supabase, userId } = await authenticatedClient()
    const [userOneId, userTwoId] = [userId, friendUserId].sort()
    const { error } = await supabase.from('friendships').delete().eq('user_one_id', userOneId).eq('user_two_id', userTwoId)
    if (error) throw new Error('Friend could not be removed.')
  },
}
