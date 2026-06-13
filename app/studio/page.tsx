'use client'

import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { StudioSidebar } from '@/components/StudioSidebar'
import { mockCreatorAnalytics, mockWorldData } from '@/lib/mockData'
import Link from 'next/link'
import { Plus, TrendingUp, Users, Zap } from 'lucide-react'

const sidebarLinks = [
  { href: '/studio', label: 'Dashboard', icon: '📊', active: true },
  { href: '/studio/worlds', label: 'Worlds', icon: '🌍' },
  { href: '/studio/scenes', label: 'Scenes', icon: '🎬' },
  { href: '/studio/analytics', label: 'Analytics', icon: '📈' },
  { href: '/studio/publish', label: 'Publish', icon: '🚀' },
  { href: '/studio/settings', label: 'Settings', icon: '⚙️' },
]

export default function StudioPage() {
  const analytics = mockCreatorAnalytics
  const world = mockWorldData

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex">
        {/* Sidebar */}
        <StudioSidebar links={sidebarLinks} />

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-playfair font-bold text-gold-primary mb-2">
              Welcome back, Creator
            </h1>
            <p className="text-slate-lighter text-lg">
              Manage your worlds, track analytics, and engage your audience.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Link href="/studio/worlds/new">
              <div className="glass-gold rounded-lg p-8 cursor-pointer hover:border-gold-accent transition-all group">
                <Plus className="w-8 h-8 text-gold-primary mb-4 group-hover:scale-110 transition" />
                <h3 className="text-lg font-playfair font-bold text-slate-light mb-2 group-hover:text-gold-primary transition">
                  New World
                </h3>
                <p className="text-slate-lighter text-sm">
                  Start building an epic story
                </p>
              </div>
            </Link>

            <Link href="/studio/analytics">
              <div className="glass-violet rounded-lg p-8 cursor-pointer hover:border-violet-light transition-all group">
                <TrendingUp className="w-8 h-8 text-violet-light mb-4 group-hover:scale-110 transition" />
                <h3 className="text-lg font-playfair font-bold text-slate-light mb-2 group-hover:text-violet-light transition">
                  View Analytics
                </h3>
                <p className="text-slate-lighter text-sm">
                  See what captivates readers
                </p>
              </div>
            </Link>

            <Link href="/studio/worlds">
              <div className="glass-gold rounded-lg p-8 cursor-pointer hover:border-gold-accent transition-all group">
                <Zap className="w-8 h-8 text-gold-primary mb-4 group-hover:scale-110 transition" />
                <h3 className="text-lg font-playfair font-bold text-slate-light mb-2 group-hover:text-gold-primary transition">
                  Edit Worlds
                </h3>
                <p className="text-slate-lighter text-sm">
                  Manage your published stories
                </p>
              </div>
            </Link>
          </div>

          {/* Current Project */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Main Project Card */}
            <div className="lg:col-span-2">
              <div className="glass-violet rounded-lg p-8">
                <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
                  Current Project: {world.title}
                </h2>

                {/* Project Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-darkest rounded p-4">
                    <p className="text-slate-lighter text-sm mb-1">Total Plays</p>
                    <p className="text-2xl font-playfair font-bold text-gold-primary">
                      {(world.totalPlays / 1000).toFixed(1)}k
                    </p>
                  </div>
                  <div className="bg-slate-darkest rounded p-4">
                    <p className="text-slate-lighter text-sm mb-1">Completion Rate</p>
                    <p className="text-2xl font-playfair font-bold text-violet-light">
                      {world.completionRate}%
                    </p>
                  </div>
                  <div className="bg-slate-darkest rounded p-4">
                    <p className="text-slate-lighter text-sm mb-1">Avg Rating</p>
                    <p className="text-2xl font-playfair font-bold text-gold-primary">
                      {world.averageRating.toFixed(1)}★
                    </p>
                  </div>
                  <div className="bg-slate-darkest rounded p-4">
                    <p className="text-slate-lighter text-sm mb-1">Scenes</p>
                    <p className="text-2xl font-playfair font-bold text-violet-light">
                      {world.sceneCount}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button variant="primary">Edit World</Button>
                  <Button variant="secondary">Manage Scenes</Button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <div className="glass-gold rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-5 h-5 text-gold-primary" />
                  <span className="text-slate-lighter text-sm">Audience</span>
                </div>
                <p className="text-3xl font-playfair font-bold text-slate-light">
                  {(analytics.audienceSize / 1000).toFixed(1)}k
                </p>
              </div>
              <div className="glass-violet rounded-lg p-6">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-5 h-5 text-violet-light" />
                  <span className="text-slate-lighter text-sm">Score</span>
                </div>
                <p className="text-3xl font-playfair font-bold text-slate-light">
                  {analytics.obsessionScore}/100
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-gold rounded-lg p-8">
            <h3 className="text-xl font-playfair font-bold text-slate-light mb-6">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: 'Scene published', world: 'The Crown That Forgot Her', time: '2 hours ago' },
                { action: 'New player milestone', world: 'The Crown That Forgot Her', time: '5 hours ago' },
                { action: 'Relic unlocked by 45% of players', world: 'The Crown That Forgot Her', time: 'Yesterday' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 pb-4 border-b border-slate-dark last:border-0">
                  <div className="w-2 h-2 rounded-full bg-gold-primary" />
                  <div className="flex-1">
                    <p className="text-slate-light font-medium">{item.action}</p>
                    <p className="text-slate-lighter text-sm">{item.world}</p>
                  </div>
                  <span className="text-slate-lighter text-sm">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
