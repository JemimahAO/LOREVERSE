// Core data types for Loreverse

export interface World {
  id: string
  title: string
  subtitle: string
  creator: string
  creatorId: string
  description: string
  genre: string[]
  coverImage: string
  status: 'draft' | 'published' | 'archived'
  totalPlays: number
  completionRate: number
  averageRating: number
  relicCount: number
  sceneCount: number
  createdAt: string
  updatedAt: string
  scenes: Scene[]
  griotIntro?: GriotIntro
}

export interface Scene {
  id: string
  worldId: string
  title: string
  description: string
  narrative: string
  backgroundImage: string
  order: number
  choices: Choice[]
  relics: Relic[]
  reactions: Reaction[]
  audioUrl?: string
  published: boolean
}

export interface Choice {
  id: string
  sceneId: string
  text: string
  nextSceneId: string | null
  impact: string
  selectionCount: number
}

export interface Relic {
  id: string
  worldId: string
  title: string
  description: string
  category: 'weapon' | 'artifact' | 'memory' | 'treasure'
  image: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  unlockedAt?: string
  unlockCondition: string
}

export interface Reaction {
  id: string
  type: 'heart' | 'angry' | 'sad' | 'wow'
  count: number
  userReacted?: boolean
}

export interface GriotIntro {
  id: string
  worldId: string
  title: string
  voice: string
  narration: string
  audioUrl?: string
  duration: number
  published: boolean
}

export interface JourneyNode {
  id: string
  sceneId: string
  title: string
  status: 'completed' | 'current' | 'locked' | 'available'
  relicsUnlocked: Relic[]
}

export interface CreatorAnalytics {
  worldId: string
  totalPlays: number
  completionRate: number
  averageSessionTime: number
  obsessionScore: number
  topChoice: Choice
  reactions: Record<string, number>
  audienceSize: number
  newVsReturning: { new: number; returning: number }
  topRegions: { region: string; count: number }[]
  deviceBreakdown: { device: string; percentage: number }[]
  relicUnlockRates: Record<string, number>
}

export interface AdminApproval {
  id: string
  worldId: string
  creator: string
  title: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
  riskScore: number
  notes: string
}

export interface ModerationEvent {
  id: string
  type: 'content' | 'user' | 'system'
  content: string
  reportedBy: string
  severity: 'low' | 'medium' | 'high'
  status: 'unreviewed' | 'in_review' | 'resolved'
  reason: string
  action?: string
}

export interface LiveEvent {
  id: string
  timestamp: string
  type: 'play' | 'unlock' | 'publish' | 'reaction'
  description: string
  world?: string
  user?: string
  impact?: number
}

export interface UserProfile {
  id: string
  username: string
  email: string
  role: 'reader' | 'creator' | 'admin'
  avatar?: string
  joinedAt: string
  isCreator: boolean
}
