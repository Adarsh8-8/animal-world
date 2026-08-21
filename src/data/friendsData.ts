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

export interface ChatMessage {
  id: string
  text: string
  time: string
  mine?: boolean
  kind?: 'animal' | 'trade' | 'battle'
}

export const friends: Friend[] = [
  { id: 'maya', name: 'Maya Rivers', username: '@maya_rivers', avatar: '🦊', online: true, favorite: true, preview: 'That snow leopard is incredible!', lastActive: '2m' },
  { id: 'arjun', name: 'Arjun Mehta', username: '@arjunmehta', avatar: '🐯', online: true, preview: 'Ready for a friendly battle?', lastActive: '8m' },
  { id: 'zoe', name: 'Zoe Patel', username: '@zoeexplores', avatar: '🦜', online: false, favorite: true, preview: 'I found a new habitat today.', lastActive: '1h' },
  { id: 'noah', name: 'Noah Kim', username: '@noahwild', avatar: '🐼', online: false, preview: 'Trade request sent.', lastActive: 'Yesterday' },
  { id: 'lina', name: 'Lina Shah', username: '@linasafari', avatar: '🐋', online: true, preview: 'See you in Animal World!', lastActive: 'Yesterday' },
]

export const friendRequests = [
  { id: 'kai', name: 'Kai Wilson', username: '@kai_tracks', avatar: '🦉' },
  { id: 'ria', name: 'Ria Kapoor', username: '@ria_roams', avatar: '🦓' },
]

export const messagesByFriend: Record<string, ChatMessage[]> = {
  maya: [
    { id: 'm1', text: 'Hi! Did you see the new mountain trail?', time: '10:24' },
    { id: 'm2', text: 'Yes — it looks perfect for rare animal spotting.', time: '10:26', mine: true },
    { id: 'm3', text: 'Snow Leopard', time: '10:28', kind: 'animal' },
    { id: 'm4', text: 'I would love to trade for one someday.', time: '10:29' },
  ],
  arjun: [{ id: 'a1', text: 'Ready for a friendly battle?', time: '09:42' }, { id: 'a2', text: 'Battle Challenge', time: '09:43', kind: 'battle', mine: true }],
  zoe: [{ id: 'z1', text: 'I found a new habitat today.', time: 'Yesterday' }, { id: 'z2', text: 'Trade Request', time: 'Yesterday', kind: 'trade' }],
  noah: [{ id: 'n1', text: 'Trade request sent.', time: 'Yesterday' }],
  lina: [{ id: 'l1', text: 'See you in Animal World!', time: 'Yesterday' }],
}
