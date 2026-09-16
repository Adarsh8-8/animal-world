import type { ChatMessage, Friend, FriendRequest } from './models'

export type { ChatMessage, Friend, FriendRequest } from './models'

export const friends: Friend[] = []
export const friendRequests: FriendRequest[] = []
export const messagesByFriend: Record<string, ChatMessage[]> = {}
