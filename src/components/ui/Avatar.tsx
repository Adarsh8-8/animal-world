import type { CSSProperties, ReactNode } from 'react'

export interface AvatarProps {
  src?: string
  alt: string
  children?: ReactNode
  size?: number | string
  online?: boolean
  decorative?: boolean
  className?: string
}

export function Avatar({ src, alt, children, size, online, decorative = false, className }: AvatarProps) {
  const style = size ? { '--ui-avatar-size': typeof size === 'number' ? `${size}px` : size } as CSSProperties : undefined
  return (
    <span className={`ui-avatar${className ? ` ${className}` : ''}`} {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': alt })} style={style}>
      {src ? <img src={src} alt="" /> : children}
      {online === undefined ? null : <i className={online ? 'ui-avatar__status ui-avatar__status--online is-online' : 'ui-avatar__status'} aria-hidden="true" />}
    </span>
  )
}
