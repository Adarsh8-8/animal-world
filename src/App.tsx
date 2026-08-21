import { useState } from 'react'
import { BrowserRouter, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ActionBar } from './components/ActionBar'
import { CascadingMenu } from './components/CascadingMenu'
import { FriendsPage } from './components/FriendsPage'
import { GamePlaceholder } from './components/GamePlaceholder'
import { IconButton } from './components/IconButton'
import { ProfilePage } from './components/ProfilePage'
import { ServersPage } from './components/ServersPage'
import { StatusRow } from './components/StatusRow'
import { TimerPage } from './components/TimerPage'
import { friends } from './data/friendsData'
import { servers } from './data/serverData'

type ActionName = 'Home' | 'Timer' | 'Camera' | 'AI' | 'Friends'

const messages: Record<Exclude<ActionName, 'Friends'>, string> = {
  Home: 'You are already on Home.',
  Timer: 'Timer tools are coming in a future level.',
  Camera: 'Camera tools are coming in a future level.',
  AI: 'AI tools are coming in a future level.',
}

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<HomeRoute />} />
    <Route path="/profile" element={<ProfileRoute />} />
    <Route path="/watch" element={<TimerRoute />} />
    <Route path="/friends" element={<FriendsRoute />} />
    <Route path="/friends/:friendId" element={<FriendsRoute />} />
    <Route path="/servers" element={<ServersRoute />} />
    <Route path="/servers/:serverId" element={<ServersRoute />} />
    <Route path="/servers/:serverId/:channelId" element={<ServersRoute />} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>
}

function HomeRoute() {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('Welcome to Animal World')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const handleAction = (action: ActionName) => {
    if (action === 'Friends') return navigate('/friends')
    if (action === 'Timer') return navigate('/watch')
    if (action === 'Home') return navigate('/')
    setNotice(messages[action])
  }
  return <main className="app-shell">
    <header className="top-controls" aria-label="Primary navigation"><div className="left-controls"><IconButton label="Menu" icon="menu" expanded={isMenuOpen} onClick={() => setIsMenuOpen((isOpen) => !isOpen)} /></div><IconButton label="Servers" icon="servers" onClick={() => { setIsMenuOpen(false); navigate('/servers') }} /></header>
    <StatusRow />
    <GamePlaceholder />
    <ActionBar onAction={handleAction} />
    {isMenuOpen ? <CascadingMenu onClose={() => setIsMenuOpen(false)} onProfile={() => navigate('/profile')} /> : null}
    <p className="sr-only" aria-live="polite">{notice}</p>
  </main>
}

function ProfileRoute() { const navigate = useNavigate(); return <ProfilePage onHome={() => navigate('/')} /> }
function TimerRoute() { const navigate = useNavigate(); return <TimerPage onHome={() => navigate('/')} /> }

function FriendsRoute() {
  const navigate = useNavigate()
  const { friendId } = useParams()
  if (friendId && !friends.some((friend) => friend.id === friendId)) return <NotFound />
  return <FriendsPage friendId={friendId} onHome={() => navigate('/')} onFriendSelect={(id) => navigate(`/friends/${id}`)} onChatBack={() => navigate('/friends')} />
}

function ServersRoute() {
  const navigate = useNavigate()
  const { serverId, channelId } = useParams()
  const server = serverId ? servers.find((item) => item.id === serverId) : undefined
  if (serverId && !server) return <NotFound />
  if (channelId && !server?.channels.some((channel) => channel.id === channelId)) return <NotFound />
  return <ServersPage serverId={serverId} channelId={channelId} onHome={() => navigate('/')} onServerSelect={(id) => navigate(`/servers/${id}`)} onChannelSelect={(server, channel) => navigate(`/servers/${server}/${channel}`)} onServerBack={() => navigate('/servers')} onChannelBack={(id) => navigate(`/servers/${id}`)} />
}

function NotFound() {
  const navigate = useNavigate()
  return <main className="not-found-page"><div><h1>Page not found</h1><p>This route does not exist in Animal World.</p><button type="button" onClick={() => navigate('/')}>Return Home</button></div></main>
}
