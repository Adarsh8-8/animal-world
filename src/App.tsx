import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ActionBar } from './components/ActionBar'
import { CascadingMenu } from './components/CascadingMenu'
import { GamePlaceholder } from './components/GamePlaceholder'
import { AppIcon } from './components/AppIcon'
import { IconButton } from './components/ui/IconButton'
import { NotFoundState } from './components/ui/NotFoundState'
import { HomeEnvironment } from './components/HomeEnvironment'
import { StatusRow } from './components/StatusRow'
import { ThemeIndicator } from './components/ThemeIndicator'
import { homeNotice } from './data/homeData'
import { servers } from './data/serverData'
import { useAuth } from './auth'
import { AuthPage } from './components/AuthPage'
import { ProfileSetupPage } from './components/ProfileSetupPage'

const FriendsPage = lazy(() => import('./components/FriendsPage').then(({ FriendsPage: Page }) => ({ default: Page })))
const ProfilePage = lazy(() => import('./components/ProfilePage').then(({ ProfilePage: Page }) => ({ default: Page })))
const ServersPage = lazy(() => import('./components/ServersPage').then(({ ServersPage: Page }) => ({ default: Page })))
const SettingsPage = lazy(() => import('./components/SettingsPage').then(({ SettingsPage: Page }) => ({ default: Page })))
const TimerPage = lazy(() => import('./components/TimerPage').then(({ TimerPage: Page }) => ({ default: Page })))

export default function App() {
  return <BrowserRouter><Suspense fallback={null}><Routes>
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
    <Route path="/auth" element={<AuthRoute />} />
    <Route path="/setup-profile" element={<ProfileSetupRoute />} />
    <Route path="*" element={<NotFound />} />
  </Routes></Suspense></BrowserRouter>
}

function AppLayout() {
  return <div className="app-layout"><Outlet /><div className="global-bottom-navigation"><ActionBar /></div></div>
}

function HomeRoute() {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return <main className="app-shell">
    <h1 className="sr-only">Animal World Home</h1>
    <HomeEnvironment />
    <header className="top-controls" aria-label="Primary navigation"><div className="left-controls"><IconButton ariaLabel="Menu" className="icon-button" expanded={isMenuOpen} icon={<AppIcon name="menu" />} label="Menu" onClick={() => setIsMenuOpen((isOpen) => !isOpen)} /></div><IconButton ariaLabel="Servers" className="icon-button" icon={<AppIcon name="servers" />} label="Servers" onClick={() => { setIsMenuOpen(false); navigate('/servers') }} /></header>
    <StatusRow />
    <GamePlaceholder />
    <ThemeIndicator />
    {isMenuOpen ? <CascadingMenu onClose={() => setIsMenuOpen(false)} onProfile={() => navigate('/profile')} onSettings={() => navigate('/settings')} /> : null}
    <p className="sr-only" aria-live="polite">{homeNotice}</p>
  </main>
}

function ProfileRoute() { const navigate = useNavigate(); return <ProfilePage onAuth={() => navigate('/auth')} onHome={() => navigate('/')} /> }
function TimerRoute() { const navigate = useNavigate(); return <TimerPage onHome={() => navigate('/')} /> }
function SettingsRoute() { const navigate = useNavigate(); return <SettingsPage onHome={() => navigate('/')} /> }

function FriendsRoute() {
  const navigate = useNavigate()
  const { friendId } = useParams()
  return <FriendsPage friendId={friendId} onHome={() => navigate('/')} onFriendSelect={(id) => navigate(`/friends/${id}`)} onChatBack={() => navigate('/friends')} />
}

function ServersRoute() {
  const navigate = useNavigate()
  const { serverId, channelId } = useParams()
  const server = serverId ? servers.find((item) => item.id === serverId) : undefined
  if (serverId && !server) return <NotFound />
  if (channelId && !server?.channels.some((channel) => channel.id === channelId)) return <NotFound />
  return <ServersPage serverId={serverId} channelId={channelId} onHome={() => navigate('/')} onNavigate={(path) => navigate(path)} onServerSelect={(id) => navigate(`/servers/${id}`)} onChannelSelect={(server, channel) => navigate(`/servers/${server}/${channel}`)} onServerBack={() => navigate('/servers')} onChannelBack={(id) => navigate(`/servers/${id}`)} />
}

function NotFound() {
  const navigate = useNavigate()
  return <main className="not-found-page"><NotFoundState onHome={() => navigate('/')} /></main>
}

function AuthRoute() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading, profile } = useAuth()
  if (isLoading) return null
  if (isAuthenticated) return <Navigate replace to={profile ? '/profile' : '/setup-profile'} />
  return <AuthPage onAuthenticated={() => navigate('/setup-profile')} onHome={() => navigate('/')} />
}

function ProfileSetupRoute() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading, profile } = useAuth()
  if (isLoading) return null
  if (!isAuthenticated) return <Navigate replace to="/auth" />
  if (profile) return <Navigate replace to="/profile" />
  return <ProfileSetupPage onComplete={() => navigate('/profile', { replace: true })} />
}
