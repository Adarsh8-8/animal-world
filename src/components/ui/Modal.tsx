import { useId, type ReactNode } from 'react'
import { Overlay } from './Overlay'

export interface ModalProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: ReactNode
  footer?: ReactNode
  className?: string
  contentClassName?: string
  ariaLabel?: string
  ariaLabelledby?: string
  dismissOnBackdrop?: boolean
  dismissOnEscape?: boolean
  showCloseButton?: boolean
  unstyled?: boolean
}

export function Modal({
  open,
  onClose,
  children,
  title,
  footer,
  className,
  contentClassName,
  ariaLabel,
  ariaLabelledby,
  dismissOnBackdrop,
  dismissOnEscape,
  showCloseButton = true,
  unstyled = false,
}: ModalProps) {
  const titleId = useId()
  const labelledby = ariaLabelledby ?? (title ? titleId : undefined)

  return (
    <Overlay
      ariaLabel={ariaLabel}
      ariaLabelledby={labelledby}
      className={`ui-modal${className ? ` ${className}` : ''}`}
      contentClassName={`ui-modal__content${contentClassName ? ` ${contentClassName}` : ''}`}
      dismissOnBackdrop={dismissOnBackdrop}
      dismissOnEscape={dismissOnEscape}
      onClose={onClose}
      open={open}
    >
      {unstyled ? children : <>
      {(title || showCloseButton) ? <header className="ui-modal__header">
        {title ? <h2 id={titleId}>{title}</h2> : <span />}
        {showCloseButton ? <button aria-label="Close dialog" className="ui-modal__close" onClick={onClose} type="button">×</button> : null}
      </header> : null}
      <div className="ui-modal__body">{children}</div>
      {footer ? <footer className="ui-modal__footer">{footer}</footer> : null}</>}
    </Overlay>
  )
}
