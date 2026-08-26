import { useLocation, useNavigate } from 'react-router-dom'
import { AppIcon, type AppIconName } from './AppIcon'

type BottomAction = 'Home' | 'Timer' | 'Camera' | 'AI' | 'Friends'

const actions: { label: BottomAction; icon: AppIconName; path?: string }[] = [
  { label: 'Home', icon: 'home', path: '/' },
  { label: 'Timer', icon: 'timer', path: '/watch' },
  { label: 'Camera', icon: 'camera' },
  { label: 'AI', icon: 'ai' },
  { label: 'Friends', icon: 'friends', path: '/friends' },
]

export function ActionBar() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (action: BottomAction) => {
    if (action === 'Home') return location.pathname === '/'
    if (action === 'Timer') return location.pathname === '/watch'
    if (action === 'Friends') return location.pathname.startsWith('/friends')
    return false
  }

  return (
    <nav className="action-bar" aria-label="Quick actions">
      {actions.map(({ label, icon, path }) => (
        <button
          className={`action-button${isActive(label) ? ' action-button--active' : ''}`}
          key={label}
          type="button"
          aria-label={label}
          onClick={() => path ? navigate(path) : undefined}
        >
          <span className="action-button__icon"><AppIcon name={icon} /></span>
          <span className="action-button__label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
