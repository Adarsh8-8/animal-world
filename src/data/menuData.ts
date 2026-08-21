export interface MenuNode {
  id: string
  label: string
  children?: MenuNode[]
}

export const menuSections: MenuNode[] = [
  { id: 'profile', label: 'Profile' },
  {
    id: 'collection', label: 'Collection', children: [
      { id: 'my-animals', label: 'My Animals', children: [{ id: 'all-animals', label: 'All Animals' }, { id: 'animal-favorites', label: 'Favorites' }, { id: 'animal-rare', label: 'Rare' }, { id: 'animal-legendary', label: 'Legendary' }, { id: 'recently-captured', label: 'Recently Captured' }] },
      { id: 'collection-favorites', label: 'Favorites' }, { id: 'species', label: 'Species' }, { id: 'rare', label: 'Rare' }, { id: 'legendary', label: 'Legendary' }, { id: 'missing', label: 'Missing' }, { id: 'collection-recent', label: 'Recently Captured' },
    ],
  },
  { id: 'marketplace', label: 'Marketplace', children: [{ id: 'browse', label: 'Browse' }, { id: 'featured', label: 'Featured' }, { id: 'my-listings', label: 'My Listings' }] },
  { id: 'battles', label: 'Battles', children: [{ id: 'battle-history', label: 'Battle History' }, { id: 'practice', label: 'Practice' }, { id: 'ranked', label: 'Ranked' }] },
  { id: 'leaderboard', label: 'Leaderboard', children: [{ id: 'global', label: 'Global' }, { id: 'weekly', label: 'Weekly' }, { id: 'friends-ranking', label: 'Friends' }] },
  { id: 'knowledge', label: 'Knowledge', children: [{ id: 'animal-guide', label: 'Animal Guide' }, { id: 'habitats', label: 'Habitats' }, { id: 'rarities', label: 'Rarities' }] },
  { id: 'notifications', label: 'Notifications', children: [{ id: 'all-notifications', label: 'All Notifications' }, { id: 'activity', label: 'Activity' }, { id: 'rewards', label: 'Rewards' }] },
  { id: 'settings', label: 'Settings', children: [{ id: 'account-settings', label: 'Account' }, { id: 'display-settings', label: 'Display' }, { id: 'sound-settings', label: 'Sound' }] },
  { id: 'help-about', label: 'Help & About', children: [{ id: 'help-center', label: 'Help Center' }, { id: 'how-to-play', label: 'How to Play' }, { id: 'about', label: 'About Animal World' }] },
]
