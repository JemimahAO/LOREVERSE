'use client'

import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { JourneyMap } from '@/components/JourneyMap'
import { RelicCard } from '@/components/RelicCard'
import { mockWorldData, mockRelics } from '@/lib/mockData'

export default function WorldPage() {
  const world = mockWorldData
  
  // Journey nodes from scenes
  const journeyNodes: { id: string; title: string; status: 'completed' | 'current' | 'available' | 'locked' }[] = world.scenes.map((scene, idx) => {
    let status: 'completed' | 'current' | 'available' | 'locked'
    if (idx === 0) status = 'completed'
    else if (idx === 1) status = 'current'
    else if (idx === 2) status = 'available'
    else status = 'locked'
    
    return {
      id: scene.id,
      title: scene.title,
      status,
    }
  })

  // Sample unlocked relics
  const unlockedRelics = mockRelics.slice(0, 2)
  const lockedRelics = mockRelics.slice(2, 5)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Cover */}
      <section className="relative py-12 px-6 border-b border-gold-primary border-opacity-20">
        <div className="container mx-auto max-w-6xl flex flex-col lg:flex-row gap-8 items-start">
          {/* Cover Image */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="relative aspect-square rounded-lg overflow-hidden glass-gold bg-gradient-to-br from-gold-primary via-violet-primary to-transparent">
              <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-slate-darkest opacity-50">
                {world.title.charAt(0)}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <p className="text-sm text-slate-light mb-2 uppercase tracking-wide font-medium">
              {world.genre.join(' • ')}
            </p>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-gold-primary mb-3">
              {world.title}
            </h1>
            <p className="text-xl text-slate-light mb-2">{world.subtitle}</p>
            <p className="text-sm text-slate-lighter mb-6">By {world.creator}</p>
            <p className="text-lg text-slate-light mb-8 leading-relaxed max-w-xl">
              {world.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass-gold rounded-md p-3">
                <div className="text-sm text-slate-lighter">Total Plays</div>
                <div className="text-2xl font-playfair font-bold text-gold-primary">
                  {(world.totalPlays / 1000).toFixed(1)}k
                </div>
              </div>
              <div className="glass-violet rounded-md p-3">
                <div className="text-sm text-slate-lighter">Completion</div>
                <div className="text-2xl font-playfair font-bold text-violet-light">
                  {world.completionRate}%
                </div>
              </div>
              <div className="glass-violet rounded-md p-3">
                <div className="text-sm text-slate-lighter">Scenes</div>
                <div className="text-2xl font-playfair font-bold text-violet-light">
                  {world.sceneCount}
                </div>
              </div>
              <div className="glass-gold rounded-md p-3">
                <div className="text-sm text-slate-lighter">Rating</div>
                <div className="text-2xl font-playfair font-bold text-gold-primary">
                  {world.averageRating.toFixed(1)}★
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button variant="primary" className="lg:w-auto">
              Start Your Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Journey Map */}
      <section className="py-16 md:py-24 px-6 border-b border-gold-primary border-opacity-20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-playfair font-bold text-slate-light mb-8">Your Journey</h2>
          <JourneyMap nodes={journeyNodes} />
        </div>
      </section>

      {/* Relics Section */}
      <section className="py-16 md:py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-playfair font-bold text-slate-light mb-12">Relics Collected</h2>

          {/* Unlocked */}
          <div className="mb-16">
            <h3 className="text-xl font-playfair font-bold text-gold-primary mb-6">Unlocked ({unlockedRelics.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {unlockedRelics.map((relic) => (
                <RelicCard key={relic.id} relic={relic} unlocked={true} />
              ))}
            </div>
          </div>

          {/* Locked */}
          <div>
            <h3 className="text-xl font-playfair font-bold text-slate-lighter mb-6">Locked ({lockedRelics.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lockedRelics.map((relic) => (
                <RelicCard key={relic.id} relic={relic} unlocked={false} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
