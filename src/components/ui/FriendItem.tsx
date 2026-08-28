import type { ReactNode } from 'react'
import { Avatar } from './Avatar'

export interface FriendItemProps {
  avatar: ReactNode
  name: string
  online?: boolean
  messagePreview: string
  timestamp: string
  selected?: boolean
  onClick?: () => void
  ariaLabel?: string
  className?: string
}

export function FriendItem({ avatar, name, online, messagePreview, timestamp, selected = false, onClick, ariaLabel, className }: FriendItemProps) {
  return (
    <button
      aria-label={ariaLabel ?? `Open chat with ${name}`}
      className={`friend-row${selected ? ' is-selected' : ''}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      type="button"
    >
      <Avatar alt={`${name} avatar`} className="friend-avatar" online={online}>{avatar}</Avatar>
      <span className="friend-row__body"><strong>{name}</strong><span>{messagePreview}</span></span>
      <time>{timestamp}</time>
    </button>
  )
}
