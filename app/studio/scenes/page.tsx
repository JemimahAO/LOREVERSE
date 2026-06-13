'use client'

import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { StudioSidebar } from '@/components/StudioSidebar'
import { mockWorldData } from '@/lib/mockData'
import { Save, Plus, Trash2, Eye } from 'lucide-react'
import { useState } from 'react'

const sidebarLinks = [
  { href: '/studio', label: 'Dashboard', icon: '📊' },
  { href: '/studio/worlds', label: 'Worlds', icon: '🌍' },
  { href: '/studio/scenes', label: 'Scenes', icon: '🎬', active: true },
  { href: '/studio/analytics', label: 'Analytics', icon: '📈' },
  { href: '/studio/publish', label: 'Publish', icon: '🚀' },
  { href: '/studio/settings', label: 'Settings', icon: '⚙️' },
]

export default function ScenesPage() {
  const [selectedScene, setSelectedScene] = useState(mockWorldData.scenes[0])
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="flex">
        {/* Sidebar */}
        <StudioSidebar links={sidebarLinks} />

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Scenes List */}
            <div className="lg:col-span-1">
              <div className="glass-gold rounded-lg p-6">
                <h2 className="text-xl font-playfair font-bold text-slate-light mb-4">
                  {mockWorldData.title}
                </h2>
                <p className="text-sm text-slate-lighter mb-6">
                  {mockWorldData.scenes.length} Scenes
                </p>

                <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                  {mockWorldData.scenes.map((scene, idx) => (
                    <button
                      key={scene.id}
                      onClick={() => {
                        setSelectedScene(scene)
                        setIsEditing(false)
                      }}
                      className={`w-full text-left p-3 rounded-lg border-2 transition ${
                        selectedScene.id === scene.id
                          ? 'border-gold-primary bg-gold-primary bg-opacity-10'
                          : 'border-slate-dark hover:border-gold-primary'
                      }`}
                    >
                      <p className="text-sm font-medium text-slate-light">Scene {idx + 1}</p>
                      <p className="text-xs text-slate-lighter">{scene.title}</p>
                    </button>
                  ))}
                </div>

                <Button variant="secondary" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Scene
                </Button>
              </div>
            </div>

            {/* Scene Editor */}
            <div className="lg:col-span-2">
              <div className="glass-violet rounded-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-playfair font-bold text-slate-light">
                    {selectedScene.title}
                  </h2>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      Preview
                    </Button>
                    <Button variant="primary" size="sm">
                      <Save className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>

                {/* Scene Fields */}
                <div className="space-y-6">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-slate-lighter mb-2">
                      Scene Title
                    </label>
                    <input
                      type="text"
                      value={selectedScene.title}
                      className="w-full px-4 py-2 bg-slate-darkest border border-gold-primary border-opacity-30 rounded-lg text-slate-light focus:outline-none focus:border-gold-primary"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-slate-lighter mb-2">
                      Description
                    </label>
                    <textarea
                      value={selectedScene.description}
                      rows={3}
                      className="w-full px-4 py-2 bg-slate-darkest border border-gold-primary border-opacity-30 rounded-lg text-slate-light focus:outline-none focus:border-gold-primary"
                    />
                  </div>

                  {/* Narrative */}
                  <div>
                    <label className="block text-sm font-medium text-slate-lighter mb-2">
                      Narrative Text
                    </label>
                    <textarea
                      value={selectedScene.narrative}
                      rows={5}
                      className="w-full px-4 py-2 bg-slate-darkest border border-gold-primary border-opacity-30 rounded-lg text-slate-light focus:outline-none focus:border-gold-primary"
                    />
                  </div>

                  {/* Choices */}
                  <div>
                    <h3 className="text-lg font-playfair font-bold text-slate-light mb-4">
                      Player Choices
                    </h3>
                    <div className="space-y-3">
                      {selectedScene.choices.map((choice, idx) => (
                        <div key={choice.id} className="flex items-start gap-3 p-4 bg-slate-darkest rounded-lg">
                          <div className="flex-1">
                            <p className="text-sm text-slate-lighter mb-1">Choice {idx + 1}</p>
                            <p className="text-slate-light font-medium">{choice.text}</p>
                          </div>
                          <button className="text-slate-lighter hover:text-rose-500 transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <Button variant="secondary" className="w-full mt-4">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Choice
                    </Button>
                  </div>

                  {/* Relics */}
                  <div>
                    <h3 className="text-lg font-playfair font-bold text-slate-light mb-4">
                      Unlockable Relics
                    </h3>
                    <div className="space-y-2">
                      {selectedScene.relics.map((relic) => (
                        <div
                          key={relic.id}
                          className="flex items-center gap-3 p-3 bg-slate-darkest rounded-lg"
                        >
                          <span className="text-2xl">
                            {relic.category === 'weapon' && '⚔️'}
                            {relic.category === 'artifact' && '✨'}
                            {relic.category === 'memory' && '📖'}
                            {relic.category === 'treasure' && '💎'}
                          </span>
                          <span className="text-slate-light font-medium flex-1">{relic.title}</span>
                          <button className="text-slate-lighter hover:text-rose-500 transition">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <Button variant="secondary" className="w-full mt-4">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Relic
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
