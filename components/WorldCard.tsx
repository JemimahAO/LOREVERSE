'use client'

import Image from 'next/image'
import { World } from '@/lib/types'

interface WorldCardProps {
  world: World
}

export function WorldCard({ world }: WorldCardProps) {
  return (
    <div className="glass-violet rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      {/* Image */}
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={world.coverImage}
          alt={world.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-40" />
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-playfair font-bold text-slate-light mb-1 line-clamp-2">
          {world.title}
        </h3>
        <p className="text-xs text-slate-lighter mb-2 line-clamp-2">
          {world.creator}
        </p>
        <p className="text-xs text-slate-lighter mb-3 line-clamp-2">
          {world.description}
        </p>
        <div className="text-xs text-slate-lighter space-y-1 mt-auto">
          <div className="flex justify-between">
            <span>Plays</span>
            <span className="text-violet-light">{(world.totalPlays / 1000).toFixed(1)}k</span>
          </div>
          <div className="flex justify-between">
            <span>Completion</span>
            <span className="text-violet-light">{world.completionRate}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
