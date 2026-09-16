export type AppIconName = 'menu' | 'servers' | 'home' | 'timer' | 'camera' | 'ai' | 'friends'

export interface NavigationItemData {
  label: 'Home' | 'Timer' | 'Camera' | 'AI' | 'Friends'
  icon: AppIconName
  path?: string
}

export interface StatusStory {
  name: string
  avatar: string
  own?: boolean
}

export interface MenuNode {
  id: string
  label: string
  children?: MenuNode[]
}

export interface Friend {
  id: string
  name: string
  username: string
  avatar: string
  online: boolean
  favorite?: boolean
  preview: string
  lastActive: string
}

export interface FriendRequest {
  id: string
  name: string
  username: string
  avatar: string
}

export interface ChatMessage {
  id: string
  text: string
  time: string
  mine?: boolean
  kind?: 'animal' | 'trade' | 'battle'
}

export interface ServerChannel {
  id: string
  label: string
  icon: string
  placeholder: string[]
  unread?: number
  live?: boolean
}

export interface Server {
  id: string
  name: string
  icon: string
  iconClass: string
  description: string
  channels: ServerChannel[]
}

export interface DesktopServerWorld {
  id: string
  serverId: string
  name: string
  icon: string
  tagline: string
  description: string
  onlineCount: string
  ctaLabel: string
  accent: 'red' | 'green' | 'gold' | 'purple' | 'blue'
}

export interface LeaderboardEntry {
  rank: string
  name: string
  score: string
}

export interface Animal {
  id: 'snow-leopard'
  name: string
  emoji: string
  actionLabel: string
  tradeDescription: string
}

export interface PlayerProfile {
  initials: string
  name: string
  levelProgress: string
}

export interface LabelValue {
  label: string
  value: string
}
