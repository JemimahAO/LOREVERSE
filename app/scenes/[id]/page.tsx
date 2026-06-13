'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { AudioControls } from '@/components/AudioControls'
import { Heart, Angry, Frown, Smile, Volume2 } from 'lucide-react'

export default function ScenePage() {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState(0)

  const emotions = [
    { icon: Heart, label: 'Heart', value: 'heart' },
    { icon: Angry, label: 'Angry', value: 'angry' },
    { icon: Frown, label: 'Sad', value: 'sad' },
    { icon: Smile, label: 'Wise', value: 'wise' },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Scene Content */}
          <div className="lg:col-span-2">
            <div className="glass-violet rounded-lg p-8 mb-8">
              <h1 className="font-playlair text-4xl text-gold-primary mb-2">Let the Grist Speak</h1>
              <p className="text-slate-light mb-6">Scene 3 of 5 • The Soldier's Mistake</p>

              {/* Narrative text */}
              <div className="bg-slate-darkest rounded-lg p-6 mb-6 border border-slate-dark">
                <p className="text-slate-light leading-relaxed mb-4">
                  Close your eyes, traveler. Listen to the voice that emerges from the machine. The Grist speaks to you now,
                  revealing secrets of ages past. Your connection to its consciousness grows stronger. The machinery hums with
                  ancient knowledge, and with each word, your path becomes clearer.
                </p>
                <p className="text-slate-lighter text-sm italic">
                  "One wrong choice. One simple moment of faith broken. And the kingdom would burn."
                </p>
              </div>

              {/* Audio player */}
              <div className="mb-8">
                <h3 className="text-slate-light mb-4 flex items-center gap-2">
                  <Volume2 size={16} className="text-gold-primary" />
                  Narrated Intro
                </h3>
                <AudioControls currentTime={currentTime} duration={120} />
              </div>

              {/* Choice buttons */}
              <div className="space-y-3">
                <h3 className="text-slate-light mb-4">What do you feel?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { choice: 'speak', label: 'Speak the forbidden name', emotion: 'heart' },
                    { choice: 'remain', label: 'Remain silent and watch', emotion: 'wise' },
                  ].map((item) => (
                    <button
                      key={item.choice}
                      onClick={() => setSelectedChoice(item.choice)}
                      className={`p-4 rounded-lg border-2 transition ${
                        selectedChoice === item.choice
                          ? 'border-gold-primary bg-gold-primary bg-opacity-10 text-gold-primary'
                          : 'border-slate-dark text-slate-light hover:border-gold-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {selectedChoice && (
                <Button variant="primary" className="w-full mt-6">
                  Continue Journey
                </Button>
              )}
            </div>
          </div>

          {/* Right: Emotion Panel & Scene Details */}
          <div className="space-y-6">
            {/* Emotion selector */}
            <div className="glass-gold rounded-lg p-6">
              <h3 className="text-slate-light mb-4">Your Reaction</h3>
              <div className="grid grid-cols-2 gap-3">
                {emotions.map((emotion) => {
                  const Icon = emotion.icon
                  return (
                    <button
                      key={emotion.value}
                      className="flex flex-col items-center gap-2 p-3 rounded-lg border border-slate-dark hover:border-gold-primary transition bg-slate-darkest hover:bg-slate-darker"
                    >
                      <Icon size={20} className="text-gold-primary" />
                      <span className="text-xs text-slate-light">{emotion.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Scene info */}
            <div className="glass-violet rounded-lg p-6">
              <h3 className="text-gold-primary mb-4 font-playlair text-lg">Scene Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-lighter">Title</p>
                  <p className="text-slate-light">Let the Grist Speak</p>
                </div>
                <div>
                  <p className="text-slate-lighter">Duration</p>
                  <p className="text-slate-light">12m 42s</p>
                </div>
                <div>
                  <p className="text-slate-lighter">Relic Reward</p>
                  <p className="text-slate-light">Relic: Broken Crown Memory</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
