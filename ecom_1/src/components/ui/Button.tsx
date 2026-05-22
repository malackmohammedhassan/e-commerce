import { cn } from '@/lib/cn'
import Link from 'next/link'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'default' | 'large' | 'small'
  href?: string
}

const baseClasses = 'inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer'

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'bg-text text-white hover:bg-text/90',
  outline: 'border-2 border-text text-text hover:bg-text hover:text-white',
  ghost: 'text-text hover:text-primary',
}

const sizeClasses = {
  default: 'px-8 py-4 text-sm',
  large: 'px-12 py-5 text-base',
  small: 'px-6 py-3 text-xs',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', href, children, ...props }, ref) => {
    const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className)

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'