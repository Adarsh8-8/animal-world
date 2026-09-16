import { useId, type ReactNode } from 'react'
import { Overlay } from './Overlay'

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom'

export interface DrawerProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: ReactNode
  side?: DrawerSide
  className?: string
  contentClassName?: string
  ariaLabel?: string
  dismissOnBackdrop?: boolean
  dismissOnEscape?: boolean
}

export function Drawer({ open, onClose, children, title, side = 'right', className, contentClassName, ariaLabel, dismissOnBackdrop, dismissOnEscape }: DrawerProps) {
  const titleId = useId()
  return (
    <Overlay
      ariaLabel={ariaLabel}
      ariaLabelledby={title ? titleId : undefined}
      className={`ui-drawer ui-drawer--${side}${className ? ` ${className}` : ''}`}
      contentClassName={`ui-drawer__content${contentClassName ? ` ${contentClassName}` : ''}`}
      dismissOnBackdrop={dismissOnBackdrop}
      dismissOnEscape={dismissOnEscape}
      onClose={onClose}
      open={open}
    >
      <header className="ui-drawer__header">
        {title ? <h2 id={titleId}>{title}</h2> : <span />}
        <button aria-label="Close drawer" className="ui-drawer__close" onClick={onClose} type="button">×</button>
      </header>
      <div className="ui-drawer__body">{children}</div>
    </Overlay>
  )
}
