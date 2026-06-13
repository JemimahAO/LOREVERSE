'use client'

import { Header } from '@/components/Header'
import { StudioSidebar } from '@/components/StudioSidebar'
import { mockAdminApprovals, mockModerationEvents, mockLiveEvents } from '@/lib/mockData'
import { cn } from '@/lib/utils'

const sidebarLinks = [
  { href: '/studio', label: 'Dashboard', icon: '📊' },
  { href: '/studio/worlds', label: 'Worlds', icon: '🌍' },
  { href: '/studio/analytics', label: 'Analytics', icon: '📈' },
  { href: '/admin', label: 'Admin Panel', icon: '🛡️' },
]

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-abyss">
      <Header variant="studio" />

      <div className="flex">
        <StudioSidebar links={sidebarLinks} />

        <main className="flex-1">
          <div className="p-8">
            <h1 className="text-4xl font-display font-bold text-gold-primary mb-12">
              Admin Dashboard
            </h1>

            <div className="space-y-8">
              {/* Admin Approvals Table */}
              <section className="glass-gold rounded-lg overflow-hidden">
                <div className="p-6 border-b border-gold-primary border-opacity-20">
                  <h2 className="text-2xl font-display font-bold text-gold-primary">
                    Content Approvals
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gold-primary border-opacity-20 bg-abyss-light">
                        <th className="text-left p-4 text-smoke font-display font-bold">Creator</th>
                        <th className="text-left p-4 text-smoke font-display font-bold">World</th>
                        <th className="text-left p-4 text-smoke font-display font-bold">Submitted</th>
                        <th className="text-left p-4 text-smoke font-display font-bold">Risk Score</th>
                        <th className="text-left p-4 text-smoke font-display font-bold">Status</th>
                        <th className="text-left p-4 text-smoke font-display font-bold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockAdminApprovals.map((approval) => (
                        <tr key={approval.id} className="border-b border-gold-primary border-opacity-10 hover:bg-abyss-light transition-colors">
                          <td className="p-4 text-ivory">{approval.creator}</td>
                          <td className="p-4 text-ivory">{approval.title}</td>
                          <td className="p-4 text-smoke text-xs">
                            {new Date(approval.submittedAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <span className={cn(
                              'px-2 py-1 rounded text-xs font-bold',
                              approval.riskScore > 70 ? 'bg-rose-accent bg-opacity-20 text-rose-accent' :
                              approval.riskScore > 40 ? 'bg-gold-primary bg-opacity-20 text-gold-primary' :
                              'bg-emerald-500 bg-opacity-20 text-emerald-400'
                            )}>
                              {approval.riskScore}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={cn(
                              'px-3 py-1 rounded text-xs font-bold',
                              approval.status === 'approved' ? 'bg-emerald-500 bg-opacity-20 text-emerald-400' :
                              approval.status === 'pending' ? 'bg-gold-primary bg-opacity-20 text-gold-primary' :
                              'bg-rose-accent bg-opacity-20 text-rose-accent'
                            )}>
                              {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                            </span>
                          </td>
                          <td className="p-4">
                            <button className="text-violet-light hover:text-gold-primary transition-colors text-xs font-bold">
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Moderation Queue */}
              <section className="glass-violet rounded-lg overflow-hidden">
                <div className="p-6 border-b border-violet-primary border-opacity-20">
                  <h2 className="text-2xl font-display font-bold text-violet-light">
                    Moderation Queue
                  </h2>
                </div>
                <div className="divide-y divide-violet-primary divide-opacity-10">
                  {mockModerationEvents.map((event) => (
                    <div key={event.id} className="p-6 hover:bg-abyss-light transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className={cn(
                              'px-2 py-1 rounded text-xs font-bold',
                              event.severity === 'high' ? 'bg-rose-accent bg-opacity-20 text-rose-accent' :
                              event.severity === 'medium' ? 'bg-gold-primary bg-opacity-20 text-gold-primary' :
                              'bg-blue-accent bg-opacity-20 text-blue-accent'
                            )}>
                              {event.severity.toUpperCase()}
                            </span>
                            <span className="text-sm font-body text-smoke capitalize">{event.type}</span>
                          </div>
                          <p className="text-sm text-ivory">{event.reason}</p>
                        </div>
                        <span className={cn(
                          'px-3 py-1 rounded text-xs font-bold',
                          event.status === 'resolved' ? 'bg-emerald-500 bg-opacity-20 text-emerald-400' :
                          event.status === 'in_review' ? 'bg-gold-primary bg-opacity-20 text-gold-primary' :
                          'bg-smoke bg-opacity-20 text-smoke'
                        )}>
                          {event.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-smoke mb-2">Reported by {event.reportedBy}</p>
                      {event.action && (
                        <p className="text-xs text-emerald-400 font-bold">Action: {event.action}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Live Event Feed */}
              <section className="glass rounded-lg overflow-hidden">
                <div className="p-6 border-b border-gold-primary border-opacity-20">
                  <h2 className="text-2xl font-display font-bold text-ivory">
                    Live Event Feed
                  </h2>
                </div>
                <div className="divide-y divide-gold-primary divide-opacity-10 max-h-96 overflow-y-auto">
                  {mockLiveEvents.map((event) => (
                    <div key={event.id} className="p-4 hover:bg-abyss-light transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-ivory mb-1">{event.description}</p>
                          {event.world && (
                            <p className="text-xs text-smoke">
                              World: <span className="text-violet-light">{event.world}</span>
                            </p>
                          )}
                          {event.user && (
                            <p className="text-xs text-smoke">
                              User: <span className="text-violet-light">{event.user}</span>
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-smoke">
                            {new Date(event.timestamp).toLocaleTimeString()}
                          </p>
                          {event.impact && (
                            <p className="text-xs text-gold-primary font-bold mt-1">+{event.impact}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
