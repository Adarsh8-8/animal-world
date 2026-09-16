import { useEffect, useId, useRef, type ReactNode } from 'react'

let openOverlayCount = 0
let previousBodyOverflow = ''

const focusableSelector = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export type OverlayRole = 'dialog' | 'alertdialog'

export interface OverlayProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  className?: string
  contentClassName?: string
  role?: OverlayRole
  ariaLabel?: string
  ariaLabelledby?: string
  dismissOnBackdrop?: boolean
  dismissOnEscape?: boolean
}

export function Overlay({
  open,
  onClose,
  children,
  className,
  contentClassName,
  role = 'dialog',
  ariaLabel,
  ariaLabelledby,
  dismissOnBackdrop = true,
  dismissOnEscape = true,
}: OverlayProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const fallbackId = useId()
  const labelId = ariaLabelledby ?? (!ariaLabel ? fallbackId : undefined)

  useEffect(() => {
    if (!open) return

    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (openOverlayCount === 0) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    openOverlayCount += 1

    const focusOverlay = () => {
      const focusTarget = contentRef.current?.querySelector<HTMLElement>(focusableSelector) ?? contentRef.current
      focusTarget?.focus()
    }
    focusOverlay()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dismissOnEscape) {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !contentRef.current) return

      const focusable = [...contentRef.current.querySelectorAll<HTMLElement>(focusableSelector)]
      if (focusable.length === 0) {
        event.preventDefault()
        contentRef.current.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      openOverlayCount = Math.max(0, openOverlayCount - 1)
      if (openOverlayCount === 0) document.body.style.overflow = previousBodyOverflow
      openerRef.current?.focus()
    }
  }, [dismissOnEscape, onClose, open])

  if (!open) return null

  return (
    <div
      className={`ui-overlay${className ? ` ${className}` : ''}`}
      onMouseDown={(event) => {
        if (dismissOnBackdrop && event.target === event.currentTarget) onClose()
      }}
    >
      <div
        aria-label={ariaLabel}
        aria-labelledby={labelId}
        aria-modal="true"
        className={`ui-overlay__content${contentClassName ? ` ${contentClassName}` : ''}`}
        ref={contentRef}
        role={role}
        tabIndex={-1}
      >
        {ariaLabelledby ? children : <>{!ariaLabel ? <span className="sr-only" id={fallbackId}>Dialog</span> : null}{children}</>}
      </div>
    </div>
  )
}
