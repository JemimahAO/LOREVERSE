'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface SidebarLink {
  href: string
  label: string
  icon: React.ReactNode
  active?: boolean
}

interface StudioSidebarProps {
  links: SidebarLink[]
}

export function StudioSidebar({ links }: StudioSidebarProps) {
  return (
    <aside className="w-64 bg-abyss-light border-r border-gold-primary border-opacity-20 h-screen overflow-y-auto sticky top-0">
      <div className="p-6 space-y-8">
        {/* Logo */}
        <Link href="/studio" className="flex items-center gap-2 mb-8">
          <div className="w-6 h-6 rounded border border-gold-primary flex items-center justify-center">
            <div className="w-3 h-3 bg-gradient-to-br from-gold-primary to-violet-primary rounded-sm" />
          </div>
          <span className="text-sm font-display font-bold text-gold-primary">STUDIO</span>
        </Link>

        {/* Links */}
        <nav className="space-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <button
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200',
                  'text-sm font-body',
                  link.active
                    ? 'bg-violet-primary text-ivory shadow-violet-glow'
                    : 'text-smoke hover:text-ivory hover:bg-abyss-light'
                )}
              >
                <span className="text-lg">{link.icon}</span>
                {link.label}
              </button>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
