import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ToastTone = 'success' | 'warning' | 'error' | 'info'

export interface ToastOptions {
  message: ReactNode
  tone?: ToastTone
  duration?: number
}

interface ToastItem extends Required<Omit<ToastOptions, 'message'>> {
  id: number
  message: ReactNode
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void
  dismissToast: (id: number) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)
let toastId = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const dismissToast = useCallback((id: number) => setToasts((current) => current.filter((toast) => toast.id !== id)), [])
  const showToast = useCallback(({ message, tone = 'info', duration = 5000 }: ToastOptions) => {
    const id = ++toastId
    setToasts((current) => [...current, { id, message, tone, duration }])
  }, [])
  const value = useMemo(() => ({ showToast, dismissToast }), [dismissToast, showToast])

  return <ToastContext.Provider value={value}>{children}<div aria-atomic="true" aria-live="polite" className="ui-toast-viewport">
    {toasts.map((toast) => <ToastItemView key={toast.id} toast={toast} onDismiss={dismissToast} />)}
  </div></ToastContext.Provider>
}

function ToastItemView({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: number) => void }) {
  useEffect(() => {
    if (toast.duration <= 0) return
    const timer = window.setTimeout(() => onDismiss(toast.id), toast.duration)
    return () => window.clearTimeout(timer)
  }, [onDismiss, toast.duration, toast.id])

  return <div className={`ui-toast ui-toast--${toast.tone}`} role="status"><span>{toast.message}</span><button aria-label="Dismiss notification" onClick={() => onDismiss(toast.id)} type="button">×</button></div>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
