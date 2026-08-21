type BottomAction = 'Home' | 'Timer' | 'Camera' | 'AI' | 'Friends'

interface ActionBarProps {
  onAction: (action: BottomAction) => void
}

const actions: { label: BottomAction; icon: string }[] = [
  { label: 'Home', icon: '⌂' },
  { label: 'Timer', icon: '⏱' },
  { label: 'Camera', icon: '📸' },
  { label: 'AI', icon: '✨' },
  { label: 'Friends', icon: '👥' },
]

export function ActionBar({ onAction }: ActionBarProps) {
  return (
    <nav className="action-bar" aria-label="Quick actions">
      {actions.map(({ label, icon }) => (
        <button
          className={`action-button${label === 'Home' ? ' action-button--active' : ''}`}
          key={label}
          type="button"
          aria-label={label}
          onClick={() => onAction(label)}
        >
          <span className="action-button__icon" aria-hidden="true">{icon}</span>
          <span className="action-button__label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
