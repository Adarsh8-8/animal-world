import type { LabelValue, PlayerProfile } from '../data/models'
import { getTransportData } from '../transport'

export interface ProfileService {
  getProfile(): Promise<PlayerProfile>
  getProfileStats(): Promise<readonly LabelValue[]>
}

export const profileService: ProfileService = {
  getProfile: async () => getTransportData<PlayerProfile>('/profile'),
  getProfileStats: async () => getTransportData<readonly LabelValue[]>('/profile/stats'),
}
