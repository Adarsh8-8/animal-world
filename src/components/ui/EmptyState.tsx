import { useId, type ReactNode } from 'react'

export interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  const titleId = useId()
  return (
    <section className={`ui-empty-state${className ? ` ${className}` : ''}`} aria-labelledby={titleId}>
      {icon ? <span className="ui-empty-state__icon" aria-hidden="true">{icon}</span> : null}
      <h2 id={titleId}>{title}</h2>
      {description ? <p>{description}</p> : null}
      {action ? <div className="ui-empty-state__action">{action}</div> : null}
    </section>
  )
}
