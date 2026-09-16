import { useLocation, useNavigate } from 'react-router-dom'
import { navigationItems } from '../data/navigationData'
import { AppIcon } from './AppIcon'
import { NavigationItem } from './ui/NavigationItem'

export function ActionBar() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (action: typeof navigationItems[number]['label']) => {
    if (action === 'Home') return location.pathname === '/'
    if (action === 'Timer') return location.pathname === '/watch'
    if (action === 'Friends') return location.pathname.startsWith('/friends')
    return false
  }

  return (
    <nav className="action-bar" aria-label="Quick actions">
      {navigationItems.map(({ label, icon, path }) => (
        <NavigationItem
          active={isActive(label)}
          ariaLabel={label}
          icon={<AppIcon name={icon} />}
          key={label}
          onClick={() => path ? navigate(path) : undefined}
          label={label}
        />
      ))}
    </nav>
  )
}
