import type { ReactNode } from 'react'

export interface ChatBubbleProps {
  message?: ReactNode
  sender: 'incoming' | 'outgoing'
  timestamp: string
  readIndicator?: ReactNode
  children?: ReactNode
  className?: string
}

export function ChatBubble({ message, sender, timestamp, readIndicator, children, className }: ChatBubbleProps) {
  return (
    <div className={`chat-message ui-chat-bubble${sender === 'outgoing' ? ' chat-message--mine' : ''}${className ? ` ${className}` : ''}`}>
      {children ?? <span>{message}</span>}
      <time>{timestamp}{readIndicator ? <span className="chat-message__read-indicator">{readIndicator}</span> : null}</time>
    </div>
  )
}
