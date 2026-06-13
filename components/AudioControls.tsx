'use client'

import { useState } from 'react'
import { Button } from './Button'
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react'

interface AudioControlsProps {
  onPlay?: () => void
  onPause?: () => void
  currentTime?: number
  duration?: number
}

export function AudioControls({ onPlay, onPause, currentTime = 0, duration = 100 }: AudioControlsProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const percentage = (currentTime / duration) * 100

  return (
    <div className="flex flex-col gap-4">
      {/* Waveform visualization */}
      <div className="h-12 bg-slate-darker rounded-lg p-3 flex items-end gap-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 bg-gradient-to-t from-violet-primary to-gold-primary rounded-sm transition-all"
            style={{
              height: `${20 + Math.random() * 60}%`,
              opacity: i < Math.floor((currentTime / duration) * 20) ? 1 : 0.3,
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-darker rounded-full h-1">
        <div
          className="bg-gradient-to-r from-violet-primary to-gold-primary h-1 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Time display and controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs text-slate-light">
          {Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')}
        </div>

        <div className="flex items-center gap-3">
          <button className="text-slate-light hover:text-gold-primary transition">
            <SkipBack size={16} />
          </button>
          <button
            onClick={() => {
              setIsPlaying(!isPlaying)
              if (!isPlaying) onPlay?.()
              else onPause?.()
            }}
            className="bg-gold-primary hover:bg-gold-accent text-slate-darkest p-2 rounded-full transition"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button className="text-slate-light hover:text-gold-primary transition">
            <SkipForward size={16} />
          </button>
          <button className="text-slate-light hover:text-gold-primary transition">
            <Volume2 size={16} />
          </button>
        </div>

        <div className="text-xs text-slate-light">
          {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, '0')}
        </div>
      </div>
    </div>
  )
}
