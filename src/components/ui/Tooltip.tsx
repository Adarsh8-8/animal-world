import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

export interface TooltipProps {
  children: ReactNode
  content: ReactNode
  className?: string
  delay?: number
  longPressDelay?: number
  releaseDuration?: number
  onLongPress?: () => void
}

export function Tooltip({
  children,
  content,
  className,
  delay = 400,
  longPressDelay = 800,
  releaseDuration = 1200,
  onLongPress,
}: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const showTimer = useRef<number | undefined>(undefined)
  const longPressTimer = useRef<number | undefined>(undefined)
  const releaseTimer = useRef<number | undefined>(undefined)
  const tooltipId = useId()

  const clearTimers = () => {
    window.clearTimeout(showTimer.current)
    window.clearTimeout(longPressTimer.current)
    window.clearTimeout(releaseTimer.current)
  }

  useEffect(() => clearTimers, [])

  const showAfterDelay = () => {
    window.clearTimeout(showTimer.current)
    showTimer.current = window.setTimeout(() => setVisible(true), delay)
  }

  const hide = () => {
    window.clearTimeout(showTimer.current)
    setVisible(false)
  }

  const beginLongPress = () => {
    window.clearTimeout(longPressTimer.current)
    longPressTimer.current = window.setTimeout(() => {
      setVisible(true)
      onLongPress?.()
    }, longPressDelay)
  }

  const endLongPress = () => {
    window.clearTimeout(longPressTimer.current)
    if (!visible) return
    window.clearTimeout(releaseTimer.current)
    releaseTimer.current = window.setTimeout(() => setVisible(false), releaseDuration)
  }

  return (
    <span
      className={`ui-tooltip${className ? ` ${className}` : ''}`}
      onMouseEnter={showAfterDelay}
      onMouseLeave={hide}
      onFocus={showAfterDelay}
      onBlur={hide}
      onPointerDown={(event) => {
        if (event.pointerType === 'touch') beginLongPress()
      }}
      onPointerUp={endLongPress}
      onPointerCancel={endLongPress}
      onPointerLeave={(event) => {
        if (event.pointerType === 'touch') endLongPress()
      }}
    >
      {children}
      <span className={`ui-tooltip__content${visible ? ' ui-tooltip__content--visible' : ''}`} id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  )
}
