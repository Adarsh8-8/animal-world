import type { DesktopServerWorld, LeaderboardEntry, Server, ServerChannel } from './models'

export type { DesktopServerWorld, LeaderboardEntry, Server, ServerChannel } from './models'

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
  { id: 'global-5', name: 'Global 5', icon: '🐺', iconClass: 'server-icon--amber', description: 'Global Animal World — an open community space for players worldwide.', channels: createChannels('Global 5') },
]

export const desktopServerWorlds: DesktopServerWorld[] = [
  { id: 'battle-arena', serverId: 'global-1', name: 'Battle Arena', icon: '⚔', tagline: 'Only the strongest survive.', description: 'Test your skills, challenge players worldwide and rise to the top of the arena.', onlineCount: '8,245', ctaLabel: 'Enter Arena', accent: 'red' },
  { id: 'wild-expeditions', serverId: 'global-2', name: 'Wild Expeditions', icon: '♣', tagline: 'Beyond the known trail.', description: 'Explore wild habitats, discover creatures and share sightings.', onlineCount: '6,734', ctaLabel: 'Start Expedition', accent: 'green' },
  { id: 'trading-post', serverId: 'global-3', name: 'Trading Post', icon: '↔', tagline: 'Trade across the realms.', description: 'Trade, negotiate and grow your collection with players worldwide.', onlineCount: '5,128', ctaLabel: 'Enter Trading Post', accent: 'gold' },
  { id: 'events-hub', serverId: 'global-4', name: 'Events Hub', icon: '✦', tagline: 'Every day is an event.', description: 'Join global events, complete challenges and earn rewards.', onlineCount: '3,642', ctaLabel: 'Enter Events Hub', accent: 'purple' },
  { id: 'global-talk', serverId: 'global-5', name: 'Global Talk', icon: '☁', tagline: 'The world is listening.', description: 'Chat, share and make new friends around the world.', onlineCount: '12,843', ctaLabel: 'Enter Global Talk', accent: 'blue' },
]

export const leaderboardEntries: LeaderboardEntry[] = [
  { rank: '1', name: 'Maya Rivers', score: '4,820' },
  { rank: '2', name: 'Arjun Mehta', score: '4,510' },
  { rank: '3', name: 'Zoe Patel', score: '4,180' },
]
