import { useRef, type ReactNode } from 'react'
import { Button, type ButtonProps } from './Button'
import { Tooltip } from './Tooltip'

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'aria-label'> {
  icon: ReactNode
  ariaLabel: string
  label?: ReactNode
  expanded?: boolean
  tooltip?: ReactNode
}

export function IconButton({ icon, ariaLabel, label, expanded, tooltip, className, onClick, ...props }: IconButtonProps) {
  const suppressNextClick = useRef(false)

  const button = (
    <Button
      {...props}
      aria-label={ariaLabel}
      aria-expanded={expanded}
      className={`ui-icon-button${className ? ` ${className}` : ''}`}
      onClick={(event) => {
        if (suppressNextClick.current) {
          suppressNextClick.current = false
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
    >{label ? <><span className="icon-button__symbol">{icon}</span><span>{label}</span></> : icon}</Button>
  )

  if (!tooltip) return button

  return (
    <Tooltip content={tooltip} onLongPress={() => { suppressNextClick.current = true }}>
      {button}
    </Tooltip>
  )
}
