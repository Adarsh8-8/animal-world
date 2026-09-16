import type { ReactNode } from 'react'
import { Drawer } from './Drawer'

export interface BottomSheetProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: ReactNode
  className?: string
  ariaLabel?: string
  dismissOnBackdrop?: boolean
  dismissOnEscape?: boolean
}

export function BottomSheet(props: BottomSheetProps) {
  return <Drawer {...props} className={`ui-bottom-sheet${props.className ? ` ${props.className}` : ''}`} side="bottom" />
}
