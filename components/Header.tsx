'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface NavLink {
  href: string
  label: string
  icon?: React.ReactNode
}

interface HeaderProps {
  logo?: React.ReactNode
  links?: NavLink[]
  actions?: React.ReactNode
  variant?: 'default' | 'studio'
}

export function Header({ logo, links, actions, variant = 'default' }: HeaderProps) {
  return (
    <header className={cn(
      'border-b border-gold-primary border-opacity-20 glass-gold backdrop-blur-md',
      'sticky top-0 z-40'
    )}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded border border-gold-primary border-opacity-50 flex items-center justify-center">
            <div className="w-4 h-4 bg-gradient-to-br from-gold-primary to-violet-primary rounded-sm opacity-60" />
          </div>
          <span className="text-xl font-display font-bold text-gold-primary">
            {variant === 'studio' ? 'LOREVERSE STUDIO' : 'LOREVERSE'}
          </span>
        </Link>

        {/* Navigation */}
        {links && (
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body text-ivory hover:text-gold-primary transition-colors flex items-center gap-2"
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Actions */}
        {actions && (
          <div className="flex items-center gap-4">
            {actions}
          </div>
        )}
      </div>
    </header>
  )
}
