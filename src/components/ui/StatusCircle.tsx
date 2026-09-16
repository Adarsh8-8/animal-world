import type { CSSProperties, ReactNode } from 'react'
import { Button } from './Button'

export interface StatusCircleProps {
  avatar: ReactNode
  label: string
  active?: boolean
  showAddButton?: boolean
  size?: number | string
  onClick?: () => void
  className?: string
}

export function StatusCircle({ avatar, label, active = false, showAddButton = false, size, onClick, className }: StatusCircleProps) {
  const style = size ? { '--ui-status-circle-size': typeof size === 'number' ? `${size}px` : size } as CSSProperties : undefined
  return (
    <Button
      aria-label={label}
      className={`status-item ui-status-circle${active ? ' status-item--active' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      style={style}
    >
      <span className="status-avatar">{avatar}{showAddButton ? <i aria-hidden="true">+</i> : null}</span>
      <span>{label}</span>
    </Button>
  )
}
