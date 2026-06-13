'use client'

import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = cn(
    'font-body font-medium rounded-md transition-all duration-200',
    'flex items-center justify-center gap-2',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  )

  const variants = {
    primary: 'bg-violet-primary hover:bg-violet-light text-ivory shadow-violet-glow',
    secondary: 'bg-gold-primary hover:bg-gold-primary hover:opacity-90 text-abyss shadow-gold-glow',
    ghost: 'bg-transparent border border-gold-primary border-opacity-40 text-gold-primary hover:border-opacity-100 hover:shadow-gold-glow',
    danger: 'bg-rose-accent hover:bg-opacity-90 text-ivory',
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
