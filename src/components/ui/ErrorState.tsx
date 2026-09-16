import type { ReactNode } from 'react'

export interface ErrorStateProps {
  title?: string
  message: string
  action?: ReactNode
  className?: string
}

export function ErrorState({ title = 'Something went wrong', message, action, className }: ErrorStateProps) {
  return (
    <section className={`ui-error-state${className ? ` ${className}` : ''}`} role="alert" aria-live="assertive">
      <h2>{title}</h2>
      <p>{message}</p>
      {action ? <div className="ui-error-state__action">{action}</div> : null}
    </section>
  )
}
