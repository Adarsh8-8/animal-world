import { useMemo, useState, type CSSProperties } from 'react'
import mobileFriendsWallpaper from '../assets/light-mode-mobile-friends-wallpaper.png'
import chatWallpaper from '../assets/friends-chat-wallpaper.png'
import desktopFriendsWallpaper from '../assets/friends-desktop-underwater-wallpaper.png'
import desktopDarkChatWallpaper from '../assets/dark-mode-desktop-chat-wallpaper.png'
import desktopLightFriendsWallpaper from '../assets/friends-desktop-light-wallpaper.png'
import lightChatWallpaper from '../assets/light-mode-chat-wallpaper.png'
import { friendRequests, friends, messagesByFriend, type ChatMessage, type Friend } from '../data/friendsData'

interface FriendsPageProps {
  onHome: () => void
  friendId?: string
  onFriendSelect: (id: string) => void
  onChatBack: () => void
}

type FriendView = 'list' | 'requests' | 'add'
type Filter = 'All' | 'Online' | 'Favorites'

export function FriendsPage({ onHome, friendId, onFriendSelect, onChatBack }: FriendsPageProps) {
  const selectedFriend = friends.find((friend) => friend.id === friendId) ?? friends[0]
  const [view, setView] = useState<FriendView>('list')
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [sentMessages, setSentMessages] = useState<ChatMessage[]>([])

  const visibleFriends = useMemo(() => friends.filter((friend) => {
    const matchesFilter = filter === 'All' || (filter === 'Online' && friend.online) || (filter === 'Favorites' && friend.favorite)
    const search = query.toLowerCase()
    return matchesFilter && (!search || friend.name.toLowerCase().includes(search) || friend.username.toLowerCase().includes(search))
  }), [filter, query])

  const messages = [...(messagesByFriend[selectedFriend.id] ?? []), ...sentMessages]

  const openFriend = (friend: Friend) => {
    setView('list')
    onFriendSelect(friend.id)
  }

  const sendMessage = () => {
    const text = draft.trim()
    if (!text) return
    setSentMessages((current) => [...current, { id: `local-${Date.now()}`, text, time: 'Now', mine: true }])
    setDraft('')
  }

  const renderSidebarContent = () => {
    if (view === 'requests') return <Requests onBack={() => setView('list')} />
    if (view === 'add') return <AddFriend onBack={() => setView('list')} />
    return <>
      <div className="friends-sidebar__tools">
        <span className="friends-search-icon" aria-hidden="true">⌕</span>
        <input aria-label="Search friends" placeholder="Search friends" value={query} onChange={(event) => setQuery(event.target.value)} />
        <button type="button" onClick={() => setView('add')}>Add Friend</button>
      </div>
      <button className="friend-requests-link" type="button" onClick={() => setView('requests')}><strong>Friend Requests</strong><span>{friendRequests.length}</span><i aria-hidden="true">›</i></button>
      <div className="friend-filters" aria-label="Friend filters">
        {(['All', 'Online', 'Favorites'] as Filter[]).map((item) => <button className={filter === item ? 'is-active' : ''} key={item} type="button" onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="friend-list">
        {visibleFriends.map((friend) => <button className={`friend-row${selectedFriend.id === friend.id ? ' is-selected' : ''}`} key={friend.id} type="button" onClick={() => openFriend(friend)}>
          <Avatar friend={friend} />
          <span className="friend-row__body"><strong>{friend.name}</strong><span>{friend.preview}</span></span>
          <time>{friend.lastActive}</time>
        </button>)}
      </div>
    </>
  }

  return (
    <main className="friends-page" style={{ '--friends-mobile-wallpaper': `url(${mobileFriendsWallpaper})`, '--friends-chat-wallpaper': `url(${chatWallpaper})`, '--friends-desktop-wallpaper': `url(${desktopFriendsWallpaper})`, '--friends-desktop-dark-chat-wallpaper': `url(${desktopDarkChatWallpaper})`, '--friends-desktop-light-wallpaper': `url(${desktopLightFriendsWallpaper})`, '--friends-light-chat-wallpaper': `url(${lightChatWallpaper})` } as CSSProperties}>
      <header className="friends-page__header"><button aria-label="Back to Home" type="button" onClick={onHome}><span className="friends-page__back-icon">‹</span><span className="friends-page__back-label">Home</span></button><h1>Friends</h1></header>
      <section className={`friends-page__layout${friendId ? ' friends-page__layout--chat-open' : ''}`}>
        <aside className="friends-sidebar" aria-label="Friends list"><h2>Friends</h2>{renderSidebarContent()}</aside>
        <section className="friends-chat" aria-label={`Chat with ${selectedFriend.name}`}>
          <header className="friends-chat__header"><button className="friends-chat__back" type="button" onClick={onChatBack}>‹</button><Avatar friend={selectedFriend} /><div><h2>{selectedFriend.name}</h2><p>{selectedFriend.online ? 'Online' : `Last active ${selectedFriend.lastActive}`}</p></div><span className="friends-chat__more" aria-hidden="true">•••</span></header>
          <div className="friends-chat__messages">
            {messages.map((message) => <MessageBubble key={message.id} message={message} />)}
          </div>
          <div className="friends-chat__actions"><button type="button">🐾 Share Animal</button><button type="button">🛒 Send Trade</button><button type="button">⚔️ Challenge</button></div>
          <form className="friends-chat__composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}><button aria-label="Attach" type="button">＋</button><input aria-label="Message" placeholder="Message" value={draft} onChange={(event) => setDraft(event.target.value)} /><button aria-label="Send" type="submit">↑</button></form>
        </section>
      </section>
    </main>
  )
}

function Avatar({ friend }: { friend: Friend }) {
  return <span className="friend-avatar" aria-hidden="true">{friend.avatar}<i className={friend.online ? 'is-online' : ''} /></span>
}

function MessageBubble({ message }: { message: ChatMessage }) {
  return <div className={`chat-message${message.mine ? ' chat-message--mine' : ''}`}>
    {message.kind ? <div className="chat-special"><strong>{message.kind === 'animal' ? `🐆 ${message.text}` : message.kind === 'trade' ? '🛒 Trade Request' : '⚔️ Battle Challenge'}</strong><span>{message.kind === 'animal' ? 'View Animal' : message.kind === 'trade' ? 'Snow Leopard ×1 · Offer: Lion ×2' : 'A player has challenged you.'}</span></div> : <span>{message.text}</span>}
    <time>{message.time}</time>
  </div>
}

function Requests({ onBack }: { onBack: () => void }) {
  return <div className="friends-subview"><button className="friends-subview__back" type="button" onClick={onBack}>‹ All friends</button><h3>Friend Requests</h3>{friendRequests.map((request) => <div className="request-row" key={request.id}><span className="friend-avatar" aria-hidden="true">{request.avatar}</span><div><strong>{request.name}</strong><span>{request.username}</span></div><button type="button">Accept</button><button type="button">Decline</button></div>)}</div>
}

function AddFriend({ onBack }: { onBack: () => void }) {
  return <div className="friends-subview"><button className="friends-subview__back" type="button" onClick={onBack}>‹ All friends</button><h3>Add Friend</h3><input aria-label="Search username" placeholder="Search username" /><div className="add-result"><span className="friend-avatar" aria-hidden="true">🦌</span><div><strong>River Scout</strong><span>@river_scout</span></div><button type="button">Add Friend</button></div></div>
}
