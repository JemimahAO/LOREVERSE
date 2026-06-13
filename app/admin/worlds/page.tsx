'use client'

import { Header } from '@/components/Header'
import { mockWorlds } from '@/lib/mockData'
import { Edit2, Trash2, Eye, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AdminWorldsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl font-playfair font-bold text-gold-primary mb-4">
              Worlds Management
            </h1>
            <p className="text-xl text-slate-lighter">
              Manage all published worlds, monitor performance, and handle content moderation.
            </p>
          </div>

          {/* Table */}
          <div className="glass-gold rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-darker border-b border-gold-primary border-opacity-30">
                  <th className="px-6 py-4 text-left text-slate-light font-playfair font-bold">World</th>
                  <th className="px-6 py-4 text-left text-slate-light font-playfair font-bold">Creator</th>
                  <th className="px-6 py-4 text-center text-slate-light font-playfair font-bold">Plays</th>
                  <th className="px-6 py-4 text-center text-slate-light font-playfair font-bold">Completion</th>
                  <th className="px-6 py-4 text-center text-slate-light font-playfair font-bold">Rating</th>
                  <th className="px-6 py-4 text-center text-slate-light font-playfair font-bold">Status</th>
                  <th className="px-6 py-4 text-center text-slate-light font-playfair font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockWorlds.map((world) => (
                  <tr key={world.id} className="border-b border-slate-dark hover:bg-slate-darkest transition">
                    <td className="px-6 py-4">
                      <Link href={`/worlds/${world.id}`} className="text-slate-light hover:text-gold-primary font-medium transition">
                        {world.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-lighter">{world.creator}</td>
                    <td className="px-6 py-4 text-center text-slate-light font-medium">
                      {(world.totalPlays / 1000).toFixed(1)}k
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-3 py-1 bg-violet-primary bg-opacity-20 text-violet-light rounded text-sm font-medium">
                        {world.completionRate}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-light font-medium">
                      {world.averageRating.toFixed(1)}★
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-block px-3 py-1 bg-gold-primary bg-opacity-20 text-gold-primary rounded text-xs font-bold uppercase">
                        {world.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/worlds/${world.id}`} className="p-2 hover:bg-slate-darker rounded transition" title="View">
                          <Eye className="w-4 h-4 text-gold-primary" />
                        </Link>
                        <button className="p-2 hover:bg-slate-darker rounded transition" title="Edit">
                          <Edit2 className="w-4 h-4 text-violet-light" />
                        </button>
                        <button className="p-2 hover:bg-slate-darker rounded transition" title="Delete">
                          <Trash2 className="w-4 h-4 text-rose-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <div className="glass-violet rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-lighter text-sm mb-2">Total Worlds</p>
                  <p className="text-3xl font-playfair font-bold text-slate-light">{mockWorlds.length}</p>
                </div>
                <div className="text-4xl opacity-30">🌍</div>
              </div>
            </div>

            <div className="glass-gold rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-lighter text-sm mb-2">Total Plays</p>
                  <p className="text-3xl font-playfair font-bold text-slate-light">
                    {(mockWorlds.reduce((acc, w) => acc + w.totalPlays, 0) / 1000).toFixed(0)}k
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-gold-primary opacity-30" />
              </div>
            </div>

            <div className="glass-violet rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-lighter text-sm mb-2">Avg Completion</p>
                  <p className="text-3xl font-playfair font-bold text-slate-light">
                    {(mockWorlds.reduce((acc, w) => acc + w.completionRate, 0) / mockWorlds.length).toFixed(0)}%
                  </p>
                </div>
                <div className="text-4xl opacity-30">✓</div>
              </div>
            </div>

            <div className="glass-gold rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-lighter text-sm mb-2">Avg Rating</p>
                  <p className="text-3xl font-playfair font-bold text-slate-light">
                    {(mockWorlds.reduce((acc, w) => acc + w.averageRating, 0) / mockWorlds.length).toFixed(1)}★
                  </p>
                </div>
                <div className="text-4xl opacity-30">⭐</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
