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

const createChannels = (serverName: string): ServerChannel[] => [
  { id: 'information', label: 'Information', icon: '📢', placeholder: ['Rules & Regulations', `${serverName} announcements`, 'Important pinned information'] },
  { id: 'capturing-area', label: 'Capturing Area', icon: '🐾', placeholder: ['Spawn Bot: A rare Snow Leopard was spotted near the ridge.', 'Maya Rivers joined the live game feed.', 'Live animal activity placeholder'], unread: 3, live: true },
  { id: 'battle-area', label: 'Battle Area', icon: '⚔️', placeholder: ['Battle Bot: Arjun challenged Zoe to a friendly match.', 'Maya won a ranked battle.', 'Live battle events placeholder'], unread: 1, live: true },
  { id: 'general', label: 'General', icon: '💬', placeholder: ['Normal server chat placeholder', 'Community conversation will appear here'] },
  { id: 'leaderboard', label: 'Leaderboard', icon: '🏆', placeholder: ['Server leaderboard placeholder', 'Rankings will appear here'] },
]

export const servers: Server[] = [
  { id: 'global-1', name: 'Global 1', icon: '🦊', iconClass: 'server-icon--amber', description: 'Global Animal World — live animal catching and community server.', channels: createChannels('Global 1') },
  { id: 'global-2', name: 'Global 2', icon: '🐼', iconClass: 'server-icon--mint', description: 'Global Animal World — an open community space for explorers.', channels: createChannels('Global 2') },
  { id: 'global-3', name: 'Global 3', icon: '🦜', iconClass: 'server-icon--violet', description: 'Global Animal World — events, discovery, and community updates.', channels: createChannels('Global 3') },
  { id: 'global-4', name: 'Global 4', icon: '🐋', iconClass: 'server-icon--blue', description: 'Global Animal World — another shared space for animal-world players.', channels: createChannels('Global 4') },
]
