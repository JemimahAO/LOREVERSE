'use client'

import { Header } from '@/components/Header'
import { mockRelics } from '@/lib/mockData'
import { Lock, Unlock, Info } from 'lucide-react'
import { useState } from 'react'

export default function RelicsPage() {
  const [selectedRelic, setSelectedRelic] = useState<string | null>(null)
  
  const unlockedRelics = mockRelics.filter((_, i) => i < 3)
  const lockedRelics = mockRelics.filter((_, i) => i >= 3)

  const selected = mockRelics.find((r) => r.id === selectedRelic)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 px-6 border-b border-gold-primary border-opacity-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-playfair font-bold text-gold-primary mb-4">
            Relic Collection
          </h1>
          <p className="text-xl text-slate-lighter max-w-2xl">
            Artifacts of legend. Unlock them through your journeys and discover the secrets they hold.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Relics Grid */}
            <div className="lg:col-span-2">
              {/* Unlocked Section */}
              <div className="mb-12">
                <h2 className="text-2xl font-playfair font-bold text-gold-primary mb-6 flex items-center gap-2">
                  <Unlock className="w-6 h-6" />
                  Unlocked ({unlockedRelics.length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {unlockedRelics.map((relic) => (
                    <button
                      key={relic.id}
                      onClick={() => setSelectedRelic(relic.id)}
                      className={`group relative aspect-square rounded-lg overflow-hidden border-2 transition transform hover:scale-105 ${
                        selectedRelic === relic.id
                          ? 'border-gold-primary scale-105'
                          : 'border-slate-dark hover:border-gold-primary'
                      }`}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-gold-primary via-violet-primary to-gold-primary opacity-20" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
                        <div className="text-3xl mb-2">
                          {relic.category === 'weapon' && '⚔️'}
                          {relic.category === 'artifact' && '✨'}
                          {relic.category === 'memory' && '📖'}
                          {relic.category === 'treasure' && '💎'}
                        </div>
                        <p className="text-sm font-medium text-slate-light leading-tight">{relic.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Locked Section */}
              <div>
                <h2 className="text-2xl font-playfair font-bold text-slate-lighter mb-6 flex items-center gap-2">
                  <Lock className="w-6 h-6" />
                  Locked ({lockedRelics.length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {lockedRelics.map((relic) => (
                    <div
                      key={relic.id}
                      className="relative aspect-square rounded-lg overflow-hidden border-2 border-slate-dark opacity-50"
                    >
                      <div className="w-full h-full bg-gradient-to-br from-slate-dark to-slate-darker" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Lock className="w-8 h-8 text-slate-light" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detail Panel */}
            <div>
              {selected ? (
                <div className="glass-gold rounded-lg p-6 sticky top-8">
                  <div className="text-5xl mb-4 text-center">
                    {selected.category === 'weapon' && '⚔️'}
                    {selected.category === 'artifact' && '✨'}
                    {selected.category === 'memory' && '📖'}
                    {selected.category === 'treasure' && '💎'}
                  </div>
                  <h3 className="text-2xl font-playfair font-bold text-slate-light mb-2 text-center">
                    {selected.title}
                  </h3>
                  <p className="text-slate-lighter text-center mb-6 text-sm">
                    {selected.category.toUpperCase()} - {selected.rarity.toUpperCase()}
                  </p>

                  <div className="bg-slate-darkest rounded-lg p-4 mb-6">
                    <h4 className="text-slate-light font-medium mb-2 flex items-center gap-2">
                      <Info className="w-4 h-4 text-gold-primary" />
                      Description
                    </h4>
                    <p className="text-slate-lighter text-sm leading-relaxed">
                      {selected.description}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-slate-lighter mb-1">Unlock Condition</p>
                      <p className="text-gold-primary font-medium">{selected.unlockCondition}</p>
                    </div>
                    <div>
                      <p className="text-slate-lighter mb-1">Rarity</p>
                      <p className="text-violet-light font-medium">{selected.rarity}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="glass-violet rounded-lg p-6 sticky top-8 text-center">
                  <p className="text-slate-lighter">
                    Select a relic to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-t border-gold-primary border-opacity-20 bg-gradient-to-b from-slate-darker to-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-playfair font-bold text-slate-light mb-8">
            Collection Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-gold rounded-lg p-6 text-center">
              <p className="text-slate-lighter text-sm mb-2">Total Collected</p>
              <p className="text-4xl font-playfair font-bold text-gold-primary">
                {unlockedRelics.length}/{mockRelics.length}
              </p>
              <p className="text-sm text-slate-lighter mt-2">
                {Math.round((unlockedRelics.length / mockRelics.length) * 100)}% Complete
              </p>
            </div>
            <div className="glass-violet rounded-lg p-6 text-center">
              <p className="text-slate-lighter text-sm mb-2">Rarest Relic</p>
              <p className="text-2xl font-playfair font-bold text-violet-light mb-1">
                Broken Crown Memory
              </p>
              <p className="text-sm text-slate-lighter">Epic Rarity</p>
            </div>
            <div className="glass-gold rounded-lg p-6 text-center">
              <p className="text-slate-lighter text-sm mb-2">Worlds Explored</p>
              <p className="text-4xl font-playfair font-bold text-gold-primary">
                3
              </p>
              <p className="text-sm text-slate-lighter mt-2">Active Journeys</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
