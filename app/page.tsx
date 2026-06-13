import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { WorldCard } from '@/components/WorldCard'
import { mockWorlds } from '@/lib/mockData'
import Link from 'next/link'
import { Compass, Sparkles, Users } from 'lucide-react'

export default function Home() {
  const featuredWorld = mockWorlds[0]
  const recentWorlds = mockWorlds.slice(0, 3)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-primary via-background to-violet-primary opacity-5 pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-sm text-gold-primary uppercase tracking-widest font-medium mb-4">
              ✨ Build Playable Storyworlds
            </p>
            <h1 className="text-5xl md:text-7xl font-playfair font-bold text-slate-light mb-6 text-balance leading-tight">
              Create immersive narratives where <span className="text-gold-primary">readers become characters</span>
            </h1>
            <p className="text-xl text-slate-lighter mb-8 text-balance max-w-3xl mx-auto leading-relaxed">
              Guide journeys, unlock relics, shape destinies. Loreverse is where epic stories come alive and data shows what truly captivates your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/explore">
                <Button variant="primary" className="text-lg px-8">
                  Explore Stories
                </Button>
              </Link>
              <Link href="/studio">
                <Button variant="secondary" className="text-lg px-8">
                  Start Creating
                </Button>
              </Link>
            </div>
          </div>

          {/* Featured World Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-16">
            <div className="lg:col-span-2">
              <Link href={`/worlds/${featuredWorld.id}`}>
                <div className="glass-gold rounded-lg p-8 hover:border-gold-accent transition group cursor-pointer">
                  <p className="text-sm text-gold-primary uppercase tracking-wide font-medium mb-3">
                    Featured World
                  </p>
                  <h2 className="text-4xl font-playfair font-bold text-slate-light mb-4 group-hover:text-gold-primary transition">
                    {featuredWorld.title}
                  </h2>
                  <p className="text-lg text-slate-light mb-6 leading-relaxed">
                    {featuredWorld.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredWorld.genre.map((g, i) => (
                      <span key={i} className="px-3 py-1 bg-gold-primary bg-opacity-20 text-gold-primary rounded text-sm font-medium">
                        {g}
                      </span>
                    ))}
                  </div>
                  <span className="text-gold-primary font-medium inline-flex items-center gap-2 group-hover:translate-x-1 transition">
                    Enter World →
                  </span>
                </div>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="space-y-4">
              <div className="glass-violet rounded-lg p-6 text-center">
                <div className="text-sm text-slate-lighter mb-2 font-medium">Total Plays</div>
                <div className="text-4xl font-playfair font-bold text-violet-light">
                  {(featuredWorld.totalPlays / 1000).toFixed(0)}k
                </div>
              </div>
              <div className="glass-gold rounded-lg p-6 text-center">
                <div className="text-sm text-slate-lighter mb-2 font-medium">Completion</div>
                <div className="text-4xl font-playfair font-bold text-gold-primary">
                  {featuredWorld.completionRate}%
                </div>
              </div>
              <div className="glass-violet rounded-lg p-6 text-center">
                <div className="text-sm text-slate-lighter mb-2 font-medium">Rating</div>
                <div className="text-4xl font-playfair font-bold text-violet-light">
                  {featuredWorld.averageRating.toFixed(1)}★
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 border-t border-gold-primary border-opacity-20 bg-gradient-to-b from-slate-darker to-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-playfair font-bold text-slate-light text-center mb-16">
            What Creators Love
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-gold rounded-lg p-8 text-center">
              <Compass className="w-12 h-12 text-gold-primary mx-auto mb-4" />
              <h3 className="text-xl font-playfair font-bold text-slate-light mb-3">
                Guide Journeys
              </h3>
              <p className="text-slate-lighter">
                Build branching narratives where every choice matters. Create paths that reveal different facets of your world.
              </p>
            </div>
            <div className="glass-violet rounded-lg p-8 text-center">
              <Sparkles className="w-12 h-12 text-violet-light mx-auto mb-4" />
              <h3 className="text-xl font-playfair font-bold text-slate-light mb-3">
                Unlock Relics
              </h3>
              <p className="text-slate-lighter">
                Design collectible artifacts that deepen engagement. Track which relics captivate your audience most.
              </p>
            </div>
            <div className="glass-gold rounded-lg p-8 text-center">
              <Users className="w-12 h-12 text-gold-primary mx-auto mb-4" />
              <h3 className="text-xl font-playfair font-bold text-slate-light mb-3">
                Measure Impact
              </h3>
              <p className="text-slate-lighter">
                Real-time analytics reveal what keeps fans hooked. See completion rates, choice patterns, and engagement metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Worlds Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-playfair font-bold text-slate-light mb-4">
              Recent Worlds
            </h2>
            <p className="text-slate-lighter text-lg">
              Discover stories from creators pushing the boundaries of interactive fiction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {recentWorlds.map((world) => (
              <Link key={world.id} href={`/worlds/${world.id}`}>
                <WorldCard world={world} />
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/explore">
              <Button variant="secondary" className="text-lg px-8">
                Explore All Worlds
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 border-t border-gold-primary border-opacity-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-playfair font-bold text-gold-primary mb-6">
            Ready to Create?
          </h2>
          <p className="text-xl text-slate-light mb-8">
            Join creators building the next generation of interactive stories and captivate audiences like never before.
          </p>
          <Link href="/studio">
            <Button variant="primary" className="text-lg px-8">
              Enter Creator Studio
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
