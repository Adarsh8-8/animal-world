import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'default' | 'primary' | 'secondary' | 'ghost'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: ButtonVariant
}

export function Button({ children, className, disabled, type = 'button', variant = 'default', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`ui-button ui-interactive ui-button--${variant}${className ? ` ${className}` : ''}`}
      disabled={disabled}
      type={type}
    >
      {children}
    </button>
  )
}
