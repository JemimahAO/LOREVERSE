'use client'

import Image from 'next/image'
import { Relic } from '@/lib/types'
import { cn } from '@/lib/utils'

interface RelicCardProps {
  relic: Relic
  unlocked?: boolean
  compact?: boolean
}

const rarityColors = {
  common: 'border-smoke',
  rare: 'border-blue-accent',
  epic: 'border-violet-primary',
  legendary: 'border-gold-primary',
}

const rarityBg = {
  common: 'bg-smoke bg-opacity-10',
  rare: 'bg-blue-accent bg-opacity-10',
  epic: 'bg-violet-primary bg-opacity-10',
  legendary: 'bg-gold-primary bg-opacity-10',
}

export function RelicCard({ relic, unlocked = true, compact = false }: RelicCardProps) {
  return (
    <div
      className={cn(
        'glass rounded-lg overflow-hidden transition-all duration-300',
        rarityColors[relic.rarity],
        'hover:shadow-lg',
        compact ? 'w-32 h-40' : 'w-full'
      )}
    >
      {/* Image */}
      <div className={cn('relative overflow-hidden bg-abyss-light', compact ? 'h-24' : 'h-32')}>
        {unlocked ? (
          <Image
            src={relic.image}
            alt={relic.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl">?</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={cn('p-3', rarityBg[relic.rarity])}>
        {/* Rarity Badge */}
        <div className="flex items-center justify-between mb-2">
          <span className={cn(
            'text-xs font-bold uppercase tracking-wider',
            relic.rarity === 'legendary' ? 'text-gold-primary' : 'text-violet-light'
          )}>
            {relic.rarity}
          </span>
          <span className="text-xs text-smoke">{relic.category}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-display font-bold text-ivory line-clamp-2 mb-1">
          {relic.title}
        </h3>

        {/* Description */}
        {!compact && (
          <p className="text-xs text-smoke line-clamp-2">
            {relic.description}
          </p>
        )}
      </div>
    </div>
  )
}
