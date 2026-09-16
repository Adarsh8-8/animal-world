import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react'
import mobileFriendsWallpaper from '../assets/light-mode-mobile-friends-wallpaper.png'
import chatWallpaper from '../assets/friends-chat-wallpaper.png'
import desktopFriendsWallpaper from '../assets/friends-desktop-underwater-wallpaper.png'
import desktopDarkChatWallpaper from '../assets/dark-mode-desktop-chat-wallpaper.png'
import desktopLightFriendsWallpaper from '../assets/friends-desktop-light-wallpaper.png'
import lightChatWallpaper from '../assets/light-mode-chat-wallpaper.png'
import { useAuth } from '../auth'
import { friendsService, type FriendRequestProfile, type FriendStatus, type PublicFriendProfile } from '../services'
import type { Friend } from '../data/models'
import { Avatar, Button, EmptyState, ErrorState, FriendItem, LoadingState } from './ui'

interface FriendsPageProps { onHome: () => void; friendId?: string; onFriendSelect: (id: string) => void; onChatBack: () => void }
type FriendView = 'list' | 'requests' | 'add'
type Filter = 'All' | 'Online' | 'Favorites'

export function FriendsPage({ onHome, friendId, onFriendSelect, onChatBack }: FriendsPageProps) {
  const { isAuthenticated } = useAuth()
  const [friends, setFriends] = useState<readonly Friend[]>([])
  const [incomingRequests, setIncomingRequests] = useState<readonly FriendRequestProfile[]>([])
  const [outgoingRequests, setOutgoingRequests] = useState<readonly FriendRequestProfile[]>([])
  const [view, setView] = useState<FriendView>('list')
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadRelationships = useCallback(async () => {
    if (!isAuthenticated) { setFriends([]); setIncomingRequests([]); setOutgoingRequests([]); return }
    setIsLoading(true); setError(null)
    try {
      const [nextFriends, nextIncoming, nextOutgoing] = await Promise.all([friendsService.getFriends(), friendsService.getIncomingRequests(), friendsService.getOutgoingRequests()])
      setFriends(nextFriends); setIncomingRequests(nextIncoming); setOutgoingRequests(nextOutgoing)
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not load friends.') } finally { setIsLoading(false) }
  }, [isAuthenticated])

  useEffect(() => { void loadRelationships() }, [loadRelationships])
  const selectedFriend = friends.find((friend) => friend.id === friendId)
  const visibleFriends = useMemo(() => friends.filter((friend) => {
    const matchesFilter = filter === 'All' || (filter === 'Online' && friend.online) || (filter === 'Favorites' && friend.favorite)
    const search = query.trim().toLowerCase()
    return matchesFilter && (!search || friend.name.toLowerCase().includes(search) || friend.username.toLowerCase().includes(search))
  }), [filter, friends, query])

  const content = () => {
    if (!isAuthenticated) return <EmptyState className="friends-empty-state" description="Sign in to manage friends." icon="⌕" title="No friends yet" />
    if (view === 'requests') return <Requests incoming={incomingRequests} outgoing={outgoingRequests} onBack={() => setView('list')} onChanged={loadRelationships} />
    if (view === 'add') return <AddFriend onBack={() => setView('list')} onChanged={loadRelationships} />
    if (isLoading) return <LoadingState message="Loading friends…" />
    if (error) return <ErrorState action={<Button onClick={() => void loadRelationships()}>Try again</Button>} message={error} title="Friends unavailable" />
    return <><div className="friends-sidebar__tools" role="search"><span className="friends-search-icon" aria-hidden="true">⌕</span><input aria-label="Search friends" placeholder="Search friends" value={query} onChange={(event) => setQuery(event.target.value)} /><Button onClick={() => setView('add')}>Add Friend</Button></div><Button className="friend-requests-link" onClick={() => setView('requests')}><strong>Friend Requests</strong><span>{incomingRequests.length}</span><i aria-hidden="true">›</i></Button><div className="friend-filters" aria-label="Friend filters">{(['All', 'Online', 'Favorites'] as Filter[]).map((item) => <Button aria-pressed={filter === item} className={filter === item ? 'is-active' : ''} key={item} onClick={() => setFilter(item)}>{item}</Button>)}</div><div className="friend-list">{visibleFriends.length > 0 ? visibleFriends.map((friend) => <FriendItem avatar={friend.avatar} key={friend.id} messagePreview={friend.preview} name={friend.name} online={friend.online} onClick={() => { setView('list'); onFriendSelect(friend.id) }} selected={selectedFriend?.id === friend.id} timestamp={friend.lastActive} />) : <EmptyState className="friends-empty-state" description="Add friends to see them here." icon="⌕" title="No friends found" />}</div></>
  }

  return <main className="friends-page" style={{ '--friends-mobile-wallpaper': `url(${mobileFriendsWallpaper})`, '--friends-chat-wallpaper': `url(${chatWallpaper})`, '--friends-desktop-wallpaper': `url(${desktopFriendsWallpaper})`, '--friends-desktop-dark-chat-wallpaper': `url(${desktopDarkChatWallpaper})`, '--friends-desktop-light-wallpaper': `url(${desktopLightFriendsWallpaper})`, '--friends-light-chat-wallpaper': `url(${lightChatWallpaper})` } as CSSProperties}><header className="friends-page__header"><Button aria-label="Back to Home" onClick={onHome}><span className="friends-page__back-icon">‹</span><span className="friends-page__back-label">Home</span></Button><h1>Friends</h1></header><section className={`friends-page__layout${friendId ? ' friends-page__layout--chat-open' : ''}`}><aside className="friends-sidebar" aria-label="Friends list"><h2>Friends</h2>{content()}</aside><section className="friends-chat" aria-label={selectedFriend ? `Friend ${selectedFriend.name}` : 'Friend details'}>{selectedFriend ? <FriendDetails friend={selectedFriend} onBack={onChatBack} onRemoved={loadRelationships} /> : <EmptyState description="Select a friend to view their details." icon="🐾" title="No friend selected" />}</section></section></main>
}

function FriendDetails({ friend, onBack, onRemoved }: { friend: Friend; onBack: () => void; onRemoved: () => Promise<void> }) {
  const [isRemoving, setIsRemoving] = useState(false)
  const remove = async () => { setIsRemoving(true); try { await friendsService.removeFriend(friend.id); await onRemoved(); onBack() } finally { setIsRemoving(false) } }
  return <><header className="friends-chat__header"><Button className="friends-chat__back" aria-label="Back to Friends" onClick={onBack}>‹</Button><Avatar alt={`${friend.name} avatar`} className="friend-avatar" decorative online={friend.online}>{friend.avatar}</Avatar><div><h2>{friend.name}</h2><p>Friend</p></div><Button disabled={isRemoving} onClick={() => void remove()}>{isRemoving ? 'Removing…' : 'Remove Friend'}</Button></header><EmptyState description="Messaging is not available yet." icon="🐾" title="No messages" /></>
}

function Requests({ incoming, outgoing, onBack, onChanged }: { incoming: readonly FriendRequestProfile[]; outgoing: readonly FriendRequestProfile[]; onBack: () => void; onChanged: () => Promise<void> }) {
  const [pendingId, setPendingId] = useState<string | null>(null)
  const respond = async (requestId: string, action: 'accept' | 'reject') => { setPendingId(requestId); try { if (action === 'accept') await friendsService.acceptFriendRequest(requestId); else await friendsService.rejectFriendRequest(requestId); await onChanged() } finally { setPendingId(null) } }
  return <div className="friends-subview"><Button className="friends-subview__back" onClick={onBack}>‹ All friends</Button><h3>Friend Requests</h3>{incoming.length === 0 && outgoing.length === 0 ? <EmptyState description="You have no pending requests." icon="🐾" title="No requests" /> : null}{incoming.map((request) => <div className="request-row" key={request.requestId}><span className="friend-avatar" aria-hidden="true">{request.avatar}</span><div><strong>{request.username}</strong><span>@{request.username}</span></div><Button disabled={pendingId === request.requestId} onClick={() => void respond(request.requestId, 'accept')}>Accept</Button><Button disabled={pendingId === request.requestId} onClick={() => void respond(request.requestId, 'reject')}>Decline</Button></div>)}{outgoing.map((request) => <div className="request-row" key={request.requestId}><span className="friend-avatar" aria-hidden="true">{request.avatar}</span><div><strong>{request.username}</strong><span>@{request.username}</span></div><span>Pending</span></div>)}</div>
}

function AddFriend({ onBack, onChanged }: { onBack: () => void; onChanged: () => Promise<void> }) {
  const [query, setQuery] = useState(''); const [results, setResults] = useState<readonly PublicFriendProfile[]>([]); const [statuses, setStatuses] = useState<Record<string, FriendStatus>>({}); const [error, setError] = useState<string | null>(null); const [isSearching, setIsSearching] = useState(false); const [pendingId, setPendingId] = useState<string | null>(null)
  const search = async (value: string) => { setQuery(value); if (!value.trim()) { setResults([]); setStatuses({}); return }; setIsSearching(true); setError(null); try { const found = await friendsService.searchUsers(value); const nextStatuses = await Promise.all(found.map(async (profile) => [profile.userId, await friendsService.getFriendStatus(profile.userId)] as const)); setResults(found); setStatuses(Object.fromEntries(nextStatuses)) } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not search users.') } finally { setIsSearching(false) } }
  const send = async (profile: PublicFriendProfile) => { setPendingId(profile.userId); try { await friendsService.sendFriendRequest(profile.userId); setStatuses((current) => ({ ...current, [profile.userId]: 'outgoing-pending' })); await onChanged() } catch (cause) { setError(cause instanceof Error ? cause.message : 'Friend request could not be sent.') } finally { setPendingId(null) } }
  const label = (status: FriendStatus | undefined) => status === 'friends' ? 'Already Friends' : status === 'outgoing-pending' ? 'Pending' : status === 'incoming-pending' ? 'Incoming Request' : 'Add Friend'
  return <div className="friends-subview"><Button className="friends-subview__back" onClick={onBack}>‹ All friends</Button><h3>Add Friend</h3><input aria-label="Search username" placeholder="Search username" value={query} onChange={(event) => void search(event.target.value)} />{isSearching ? <LoadingState message="Searching…" /> : null}{error ? <p role="alert">{error}</p> : null}{results.map((profile) => { const status = statuses[profile.userId]; const canSend = !status || status === 'add'; return <div className="add-result" key={profile.userId}><span className="friend-avatar" aria-hidden="true">{profile.avatar}</span><div><strong>{profile.username}</strong><span>@{profile.username}</span></div><Button disabled={!canSend || pendingId === profile.userId} onClick={() => void send(profile)}>{pendingId === profile.userId ? 'Sending…' : label(status)}</Button></div> })}</div>
}
