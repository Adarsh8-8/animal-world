import { Button } from './Button'

export interface NotFoundStateProps {
  onHome: () => void
  title?: string
  message?: string
  className?: string
}

export function NotFoundState({ onHome, title = 'Page not found', message = 'This route does not exist in Animal World.', className }: NotFoundStateProps) {
  return (
    <section className={`ui-not-found-state${className ? ` ${className}` : ''}`}>
      <h1>{title}</h1>
      <p>{message}</p>
      <Button onClick={onHome}>Return Home</Button>
    </section>
  )
}
