import type { LeaderboardEntry, Server, ServerChannel } from '../data/models'
import { getTransportData, transport } from '../transport'
import { serviceFailure, serviceSuccess, type ServiceResult } from './serviceTypes'

export interface ServersService {
  getServers(): Promise<readonly Server[]>
  getServerById(id: string): Promise<ServiceResult<Server>>
  getChannels(serverId: string): Promise<ServiceResult<readonly ServerChannel[]>>
  getLeaderboard(): Promise<readonly LeaderboardEntry[]>
}

export const serversService: ServersService = {
  getServers: async () => getTransportData<readonly Server[]>('/servers'),
  getServerById: async (id) => {
    const normalizedId = id.trim()
    if (!normalizedId) return serviceFailure('INVALID_IDENTIFIER', 'A server identifier is required.')
    const response = await transport.get<Server>(`/servers/${normalizedId}`)
    return response.ok ? serviceSuccess(response.data) : serviceFailure('NOT_FOUND', `Server "${normalizedId}" was not found.`)
  },
  getChannels: async (serverId) => {
    const normalizedId = serverId.trim()
    if (!normalizedId) return serviceFailure('INVALID_IDENTIFIER', 'A server identifier is required.')
    const response = await transport.get<readonly ServerChannel[]>(`/servers/${normalizedId}/channels`)
    return response.ok ? serviceSuccess(response.data) : serviceFailure('NOT_FOUND', `Server "${normalizedId}" was not found.`)
  },
  getLeaderboard: async () => getTransportData<readonly LeaderboardEntry[]>('/servers/leaderboard'),
}
