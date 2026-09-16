export interface LoadingStateProps {
  message?: string
  className?: string
}

export function LoadingState({ message = 'Loading…', className }: LoadingStateProps) {
  return (
    <div className={`ui-loading-state${className ? ` ${className}` : ''}`} role="status" aria-live="polite">
      <span className="ui-loading-state__indicator" aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
