import type { ReactNode } from 'react'

export interface ChannelItemProps {
  icon: ReactNode
  name: string
  active?: boolean
  unreadCount?: number
  live?: boolean
  onClick?: () => void
  ariaLabel?: string
  className?: string
}

export function ChannelItem({ icon, name, active = false, unreadCount, live = false, onClick, ariaLabel, className }: ChannelItemProps) {
  return (
    <button
      aria-label={ariaLabel ?? `${name}${live ? ', live' : ''}${unreadCount ? `, ${unreadCount} unread` : ''}`}
      aria-pressed={active}
      className={`server-channel ui-channel-item ui-interactive${active ? ' server-channel--active' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      type="button"
    >
      <span aria-hidden="true">{icon}</span>
      <span>{name}</span>
      {live ? <em>LIVE</em> : null}
      {unreadCount ? <i>{unreadCount}</i> : null}
    </button>
  )
}
