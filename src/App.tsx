import { useState } from 'react'
import { ActionBar } from './components/ActionBar'
import { CascadingMenu } from './components/CascadingMenu'
import { FriendsPage } from './components/FriendsPage'
import { GamePlaceholder } from './components/GamePlaceholder'
import { IconButton } from './components/IconButton'
import { ProfilePage } from './components/ProfilePage'
import { ServersPage } from './components/ServersPage'
import { StatusRow } from './components/StatusRow'
import { TimerPage } from './components/TimerPage'

type ActionName = 'Home' | 'Timer' | 'Camera' | 'AI' | 'Friends'

const messages: Record<ActionName, string> = {
  Home: 'You are already on Home.',
  Timer: 'Timer tools are coming in a future level.',
  Camera: 'Camera tools are coming in a future level.',
  AI: 'AI tools are coming in a future level.',
  Friends: 'Friends are coming in a future level.',
}

export default function App() {
  const [notice, setNotice] = useState('Welcome to Animal World')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [screen, setScreen] = useState<'home' | 'servers' | 'profile' | 'friends' | 'timer'>('home')

  const handleAction = (action: ActionName) => {
    if (action === 'Friends') {
      setIsMenuOpen(false)
      setScreen('friends')
      return
    }
    if (action === 'Timer') {
      setIsMenuOpen(false)
      setScreen('timer')
      return
    }
    setNotice(messages[action])
  }

  if (screen === 'servers') return <ServersPage onHome={() => setScreen('home')} />
  if (screen === 'profile') return <ProfilePage onHome={() => setScreen('home')} />
  if (screen === 'friends') return <FriendsPage onHome={() => setScreen('home')} />
  if (screen === 'timer') return <TimerPage onHome={() => setScreen('home')} />

  return (
    <main className="app-shell">
      <header className="top-controls" aria-label="Primary navigation">
        <div className="left-controls">
          <IconButton label="Menu" icon="menu" expanded={isMenuOpen} onClick={() => setIsMenuOpen((isOpen) => !isOpen)} />
        </div>
        <IconButton label="Servers" icon="servers" onClick={() => { setIsMenuOpen(false); setScreen('servers') }} />
      </header>

      <StatusRow />
      <GamePlaceholder />
      <ActionBar onAction={handleAction} />
      {isMenuOpen ? <CascadingMenu onClose={() => setIsMenuOpen(false)} onProfile={() => { setIsMenuOpen(false); setScreen('profile') }} /> : null}
      <p className="sr-only" aria-live="polite">{notice}</p>
    </main>
  )
}
