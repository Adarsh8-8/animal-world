import { Modal } from './Modal'

export interface ConfirmDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  loading?: boolean
  disabled?: boolean
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', destructive = false, loading = false, disabled = false }: ConfirmDialogProps) {
  return (
    <Modal
      footer={<><button className="ui-confirm-dialog__cancel" onClick={onClose} type="button">{cancelLabel}</button><button className={`ui-confirm-dialog__confirm${destructive ? ' ui-confirm-dialog__confirm--destructive' : ''}`} disabled={disabled || loading} onClick={onConfirm} type="button">{loading ? 'Working…' : confirmLabel}</button></>}
      onClose={onClose}
      open={open}
      title={title}
    >
      <p className="ui-confirm-dialog__message">{message}</p>
    </Modal>
  )
}
