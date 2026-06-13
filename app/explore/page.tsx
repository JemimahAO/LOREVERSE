'use client'

import { Header } from '@/components/Header'
import { WorldCard } from '@/components/WorldCard'
import { mockWorlds } from '@/lib/mockData'
import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null)

  // Extract unique genres
  const allGenres = Array.from(new Set(mockWorlds.flatMap((w) => w.genre)))

  // Filter worlds
  const filteredWorlds = mockWorlds.filter((world) => {
    const matchesSearch = world.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      world.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGenre = !selectedGenre || world.genre.includes(selectedGenre)
    return matchesSearch && matchesGenre
  })

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 px-6 border-b border-gold-primary border-opacity-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-playfair font-bold text-gold-primary mb-4">
            Explore Worlds
          </h1>
          <p className="text-xl text-slate-lighter mb-8">
            Discover epic storyworlds crafted by creators worldwide. Get lost in narratives, unlock relics, and shape legends.
          </p>

          {/* Search */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-primary w-5 h-5" />
            <input
              type="text"
              placeholder="Search worlds by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-darker border border-gold-primary border-opacity-30 rounded-lg text-slate-light placeholder-slate-lighter focus:outline-none focus:border-gold-primary"
            />
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Genre Filter */}
          <div className="mb-12">
            <h2 className="text-slate-light font-playfair text-xl font-bold mb-4">
              Filter by Genre
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedGenre(null)}
                className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                  selectedGenre === null
                    ? 'border-gold-primary bg-gold-primary bg-opacity-10 text-gold-primary'
                    : 'border-slate-dark text-slate-light hover:border-gold-primary'
                }`}
              >
                All Genres
              </button>
              {allGenres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                    selectedGenre === genre
                      ? 'border-violet-light bg-violet-light bg-opacity-10 text-violet-light'
                      : 'border-slate-dark text-slate-light hover:border-violet-light'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-8 text-slate-lighter">
            Found <span className="text-gold-primary font-bold">{filteredWorlds.length}</span> world
            {filteredWorlds.length !== 1 ? 's' : ''}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredWorlds.map((world) => (
              <Link key={world.id} href={`/worlds/${world.id}`}>
                <WorldCard world={world} />
              </Link>
            ))}
          </div>

          {filteredWorlds.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-lighter text-lg mb-4">
                No worlds found matching your search.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedGenre(null)
                }}
                className="text-gold-primary hover:text-gold-accent font-medium transition"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
