import { useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ActionBar } from './components/ActionBar'
import { CascadingMenu } from './components/CascadingMenu'
import { FriendsPage } from './components/FriendsPage'
import { GamePlaceholder } from './components/GamePlaceholder'
import { IconButton } from './components/IconButton'
import { HomeEnvironment } from './components/HomeEnvironment'
import { ProfilePage } from './components/ProfilePage'
import { ServersPage } from './components/ServersPage'
import { SettingsPage } from './components/SettingsPage'
import { StatusRow } from './components/StatusRow'
import { TimerPage } from './components/TimerPage'
import { ThemeIndicator } from './components/ThemeIndicator'
import { friends } from './data/friendsData'
import { servers } from './data/serverData'

export default function App() {
  return <BrowserRouter><Routes>
    <Route element={<AppLayout />}>
    <Route path="/" element={<HomeRoute />} />
    <Route path="/profile" element={<ProfileRoute />} />
    <Route path="/watch" element={<TimerRoute />} />
    <Route path="/settings" element={<SettingsRoute />} />
    <Route path="/friends" element={<FriendsRoute />} />
    <Route path="/friends/:friendId" element={<FriendsRoute />} />
    <Route path="/servers" element={<ServersRoute />} />
    <Route path="/servers/:serverId" element={<ServersRoute />} />
    <Route path="/servers/:serverId/:channelId" element={<ServersRoute />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>
}

function AppLayout() {
  return <div className="app-layout"><Outlet /><div className="global-bottom-navigation"><ActionBar /></div></div>
}

function HomeRoute() {
  const navigate = useNavigate()
  const notice = 'Welcome to Animal World'
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return <main className="app-shell">
    <HomeEnvironment />
    <header className="top-controls" aria-label="Primary navigation"><div className="left-controls"><IconButton label="Menu" icon="menu" expanded={isMenuOpen} onClick={() => setIsMenuOpen((isOpen) => !isOpen)} /></div><IconButton label="Servers" icon="servers" onClick={() => { setIsMenuOpen(false); navigate('/servers') }} /></header>
    <StatusRow />
    <GamePlaceholder />
    <ThemeIndicator />
    {isMenuOpen ? <CascadingMenu onClose={() => setIsMenuOpen(false)} onProfile={() => navigate('/profile')} onSettings={() => navigate('/settings')} /> : null}
    <p className="sr-only" aria-live="polite">{notice}</p>
  </main>
}

function ProfileRoute() { const navigate = useNavigate(); return <ProfilePage onHome={() => navigate('/')} /> }
function TimerRoute() { const navigate = useNavigate(); return <TimerPage onHome={() => navigate('/')} /> }
function SettingsRoute() { const navigate = useNavigate(); return <SettingsPage onHome={() => navigate('/')} /> }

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
