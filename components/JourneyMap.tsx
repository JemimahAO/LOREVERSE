'use client'

import { cn } from '@/lib/utils'

interface JourneyNode {
  id: string
  title: string
  status: 'completed' | 'current' | 'locked' | 'available'
}

interface JourneyMapProps {
  nodes: JourneyNode[]
  compact?: boolean
}

const statusStyles = {
  completed: 'bg-emerald-500 border-emerald-400',
  current: 'bg-violet-primary border-violet-light animate-pulse',
  available: 'bg-gold-primary border-gold-primary hover:shadow-gold-glow',
  locked: 'bg-charcoal border-smoke opacity-40',
}

const statusTextColor = {
  completed: 'text-emerald-400',
  current: 'text-violet-light',
  available: 'text-gold-primary',
  locked: 'text-smoke',
}

export function JourneyMap({ nodes, compact = false }: JourneyMapProps) {
  return (
    <div className="w-full">
      <div className={cn(
        'flex items-center gap-2 md:gap-4',
        compact ? 'justify-between' : 'justify-start overflow-x-auto pb-4'
      )}>
        {nodes.map((node, index) => (
          <div key={node.id} className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            {/* Node Circle */}
            <div className="flex flex-col items-center gap-2">
              <button
                className={cn(
                  'w-10 h-10 md:w-12 md:h-12 rounded-full border-2 transition-all duration-300',
                  'flex items-center justify-center text-xs md:text-sm font-display font-bold',
                  'cursor-pointer',
                  statusStyles[node.status]
                )}
                title={node.title}
              >
                {node.status === 'completed' && '✓'}
                {node.status === 'current' && '●'}
                {node.status === 'locked' && '🔒'}
                {node.status === 'available' && index + 1}
              </button>
              <span className={cn(
                'text-xs font-display font-bold text-center max-w-16 line-clamp-2',
                statusTextColor[node.status]
              )}>
                {node.title}
              </span>
            </div>

            {/* Connector Line */}
            {index < nodes.length - 1 && (
              <div className={cn(
                'h-1 flex-1 min-w-4 md:min-w-8',
                nodes[index + 1].status === 'locked' || node.status === 'locked'
                  ? 'bg-charcoal opacity-40'
                  : 'bg-gradient-to-r from-violet-primary to-gold-primary'
              )} />
            )}
          </div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="mt-4 text-center">
        <div className="inline-block glass-gold rounded-md px-4 py-2">
          <p className="text-xs font-body text-smoke">
            Progress: <span className="text-gold-primary font-bold">
              {nodes.filter(n => n.status === 'completed').length} / {nodes.length}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
