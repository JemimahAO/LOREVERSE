'use client'

import { Header } from '@/components/Header'
import { StudioSidebar } from '@/components/StudioSidebar'
import { mockCreatorAnalytics, mockWorldData } from '@/lib/mockData'
import { TrendingUp, Users, Zap, Heart } from 'lucide-react'

const sidebarLinks = [
  { href: '/studio', label: 'Dashboard', icon: '📊' },
  { href: '/studio/worlds', label: 'Worlds', icon: '🌍' },
  { href: '/studio/scenes', label: 'Scenes', icon: '🎬' },
  { href: '/studio/analytics', label: 'Analytics', icon: '📈', active: true },
  { href: '/studio/publish', label: 'Publish', icon: '🚀' },
  { href: '/studio/settings', label: 'Settings', icon: '⚙️' },
]

export default function AnalyticsPage() {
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
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-playfair font-bold text-gold-primary mb-2">
              Analytics & Insights
            </h1>
            <p className="text-slate-lighter">
              Understand what captivates your audience
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="glass-gold rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <TrendingUp className="w-5 h-5 text-gold-primary" />
                <span className="text-slate-lighter text-sm">Total Plays</span>
              </div>
              <p className="text-4xl font-playfair font-bold text-gold-primary">
                {analytics.totalPlays.toLocaleString()}
              </p>
            </div>

            <div className="glass-violet rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-5 h-5 text-violet-light" />
                <span className="text-slate-lighter text-sm">Completion Rate</span>
              </div>
              <p className="text-4xl font-playfair font-bold text-violet-light">
                {analytics.completionRate}%
              </p>
            </div>

            <div className="glass-gold rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-5 h-5 text-gold-primary" />
                <span className="text-slate-lighter text-sm">Audience Size</span>
              </div>
              <p className="text-4xl font-playfair font-bold text-gold-primary">
                {(analytics.audienceSize / 1000).toFixed(1)}k
              </p>
            </div>

            <div className="glass-violet rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Heart className="w-5 h-5 text-violet-light" />
                <span className="text-slate-lighter text-sm">Obsession Score</span>
              </div>
              <p className="text-4xl font-playfair font-bold text-violet-light">
                {analytics.obsessionScore}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Reactions */}
            <div className="glass-gold rounded-lg p-8">
              <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
                Player Reactions
              </h2>
              <div className="space-y-4">
                {Object.entries(analytics.reactions).map(([reaction, count]) => (
                  <div key={reaction}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-light capitalize">
                        {reaction}
                      </span>
                      <span className="text-sm font-bold text-gold-primary">
                        {count.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-darkest rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold-primary to-gold-accent"
                        style={{
                          width: `${(count / Math.max(...Object.values(analytics.reactions))) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* New vs Returning */}
            <div className="glass-violet rounded-lg p-8">
              <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
                Player Breakdown
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-light">New Players</span>
                    <span className="text-sm font-bold text-violet-light">
                      {analytics.newVsReturning.new.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-3 bg-slate-darkest rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-primary to-violet-light"
                      style={{
                        width: `${
                          (analytics.newVsReturning.new /
                            (analytics.newVsReturning.new + analytics.newVsReturning.returning)) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-light">Returning Players</span>
                    <span className="text-sm font-bold text-gold-primary">
                      {analytics.newVsReturning.returning.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-3 bg-slate-darkest rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-primary to-gold-accent"
                      style={{
                        width: `${
                          (analytics.newVsReturning.returning /
                            (analytics.newVsReturning.new + analytics.newVsReturning.returning)) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Devices */}
            <div className="glass-gold rounded-lg p-8">
              <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
                Devices
              </h2>
              <div className="space-y-4">
                {analytics.deviceBreakdown.map((device) => (
                  <div key={device.device}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-light">
                        {device.device}
                      </span>
                      <span className="text-sm font-bold text-gold-primary">
                        {device.percentage}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-darkest rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold-primary to-gold-accent"
                        style={{ width: `${device.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Regions */}
            <div className="glass-violet rounded-lg p-8">
              <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
                Top Regions
              </h2>
              <div className="space-y-3">
                {analytics.topRegions.map((region, idx) => (
                  <div
                    key={region.region}
                    className="flex items-center justify-between p-3 bg-slate-darkest rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-violet-primary flex items-center justify-center text-xs font-bold text-slate-darkest">
                        {idx + 1}
                      </span>
                      <span className="text-slate-light font-medium">{region.region}</span>
                    </div>
                    <span className="text-sm font-bold text-violet-light">
                      {region.count.toLocaleString()} plays
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Session Duration */}
          <div className="glass-gold rounded-lg p-8 mt-8">
            <h2 className="text-2xl font-playfair font-bold text-slate-light mb-6">
              Average Session Duration
            </h2>
            <div className="flex items-end gap-4 h-32">
              {[65, 42, 78, 55, 89, 72, 81].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-gold-primary to-gold-accent rounded-t transition hover:opacity-80"
                    style={{ height: `${(val / 100) * 128}px` }}
                  />
                  <p className="text-xs text-slate-lighter mt-2">Day {i + 1}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
