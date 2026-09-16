import type { ReactNode } from 'react'
import { Button } from './Button'

export interface NavigationItemProps {
  icon: ReactNode
  label: string
  active?: boolean
  onClick?: () => void
  ariaLabel?: string
  className?: string
}

export function NavigationItem({ icon, label, active = false, onClick, ariaLabel, className }: NavigationItemProps) {
  return (
    <Button
      aria-label={ariaLabel ?? label}
      aria-current={active ? 'page' : undefined}
      className={`action-button ui-navigation-item${active ? ' action-button--active' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
    >
      <span className="action-button__icon">{icon}</span>
      <span className="action-button__label">{label}</span>
    </Button>
  )
}
