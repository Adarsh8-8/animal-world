type IconName = 'home' | 'menu' | 'servers'

interface IconButtonProps {
  label: string
  icon: IconName
  onClick: () => void
  expanded?: boolean
  className?: string
}

const icons: Record<IconName, string> = {
  home: '⌂',
  menu: '☰',
  servers: '◉',
}

export function IconButton({ label, icon, onClick, expanded, className }: IconButtonProps) {
  return (
    <button className={`icon-button${className ? ` ${className}` : ''}`} type="button" onClick={onClick} aria-expanded={expanded}>
      <span className="icon-button__symbol" aria-hidden="true">{icons[icon]}</span>
      <span>{label}</span>
    </button>
  )
}
