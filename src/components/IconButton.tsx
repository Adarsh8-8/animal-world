import { AppIcon, type AppIconName } from './AppIcon'

type IconName = Extract<AppIconName, 'home' | 'menu' | 'servers'>

interface IconButtonProps {
  label: string
  icon: IconName
  onClick: () => void
  expanded?: boolean
  className?: string
}

export function IconButton({ label, icon, onClick, expanded, className }: IconButtonProps) {
  return (
    <button className={`icon-button${className ? ` ${className}` : ''}`} type="button" onClick={onClick} aria-expanded={expanded}>
      <span className="icon-button__symbol"><AppIcon name={icon} /></span>
      <span>{label}</span>
    </button>
  )
}
