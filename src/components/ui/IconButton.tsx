import { useRef, type ReactNode } from 'react'
import { Button, type ButtonProps } from './Button'
import { Tooltip } from './Tooltip'

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'aria-label'> {
  icon: ReactNode
  ariaLabel: string
  tooltip?: ReactNode
}

export function IconButton({ icon, ariaLabel, tooltip, className, onClick, ...props }: IconButtonProps) {
  const suppressNextClick = useRef(false)

  const button = (
    <Button
      {...props}
      aria-label={ariaLabel}
      className={`ui-icon-button${className ? ` ${className}` : ''}`}
      onClick={(event) => {
        if (suppressNextClick.current) {
          suppressNextClick.current = false
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
    >
      {icon}
    </Button>
  )

  if (!tooltip) return button

  return (
    <Tooltip content={tooltip} onLongPress={() => { suppressNextClick.current = true }}>
      {button}
    </Tooltip>
  )
}
