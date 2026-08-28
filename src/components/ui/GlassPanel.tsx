import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import type { GlassLevel } from './glass'

export type GlassPanelProps<T extends ElementType = 'section'> = {
  as?: T
  children: ReactNode
  className?: string
  glassLevel?: GlassLevel
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

export function GlassPanel<T extends ElementType = 'section'>({ as, children, className, glassLevel = 2, ...props }: GlassPanelProps<T>) {
  const Component = as ?? 'section'
  return <Component {...props} className={`glass-panel glass-surface--${glassLevel}${className ? ` ${className}` : ''}`}>{children}</Component>
}
