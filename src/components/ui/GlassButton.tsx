import { Button, type ButtonProps } from './Button'
import type { GlassLevel } from './glass'

export interface GlassButtonProps extends ButtonProps {
  glassTone?: 'default' | 'dark' | 'light'
  glassLevel?: GlassLevel
}

export function GlassButton({ className, glassTone = 'default', glassLevel = 2, ...props }: GlassButtonProps) {
  return <Button {...props} className={`glass-button glass-button--${glassTone} glass-surface--${glassLevel}${className ? ` ${className}` : ''}`} />
}
