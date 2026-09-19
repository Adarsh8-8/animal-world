import type { LabelValue, PlayerProfile } from '../data/models'
import { authService, type AnimalWorldProfile, type AuthResult } from '../auth/authService'
import { getTransportData } from '../transport'

export interface ProfileService {
  getProfile(): Promise<PlayerProfile>
  getProfileStats(): Promise<readonly LabelValue[]>
  updateProfile(username: string, avatar: string): Promise<AuthResult<AnimalWorldProfile>>
}

export const profileService: ProfileService = {
  getProfile: async () => getTransportData<PlayerProfile>('/profile'),
  getProfileStats: async () => getTransportData<readonly LabelValue[]>('/profile/stats'),
  updateProfile: async (username, avatar) => authService.updateAnimalWorldProfile(username, avatar),
}
