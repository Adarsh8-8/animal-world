import { animals } from '../data/animalsData'
import { friendRequests, friends, messagesByFriend } from '../data/friendsData'
import { playerProfile, profileStats } from '../data/profileData'
import { leaderboardEntries, servers } from '../data/serverData'
import {
  transportFailure,
  transportSuccess,
  type Transport,
  type TransportRequest,
  type TransportRequestOptions,
  type TransportResponse,
} from './types'

/**
 * Offline implementation of the application's API contract. Route handling is
 * deliberately contained here so service consumers remain source-agnostic.
 */
export class LocalTransport implements Transport {
  async request<TResponse, TBody = unknown>(request: TransportRequest<TBody>): Promise<TransportResponse<TResponse>> {
    if (!request.path.startsWith('/')) {
      return transportFailure('TRANSPORT_FAILURE', 'Transport paths must begin with a forward slash.')
    }

    if (request.method !== 'GET') {
      return transportFailure('ENDPOINT_UNAVAILABLE', `${request.method} ${request.path} is not available in the local transport.`)
    }

    return this.get<TResponse>(request.path, request)
  }

  get<TResponse>(path: string, options: TransportRequestOptions = {}): Promise<TransportResponse<TResponse>> {
    return Promise.resolve(this.resolveGet(path, options) as TransportResponse<TResponse>)
  }

  post<TResponse, TBody = unknown>(path: string, options?: TransportRequestOptions<TBody>): Promise<TransportResponse<TResponse>> {
    return this.request({ method: 'POST', path, ...options })
  }

  put<TResponse, TBody = unknown>(path: string, options?: TransportRequestOptions<TBody>): Promise<TransportResponse<TResponse>> {
    return this.request({ method: 'PUT', path, ...options })
  }

  delete<TResponse>(path: string, options?: TransportRequestOptions): Promise<TransportResponse<TResponse>> {
    return this.request({ method: 'DELETE', path, ...options })
  }

  private resolveGet(path: string, options: TransportRequestOptions): TransportResponse<unknown> {
    if (path === '/animals') return transportSuccess(animals)
    if (path === '/profile') return transportSuccess(playerProfile)
    if (path === '/profile/stats') return transportSuccess(profileStats)
    if (path === '/servers') return transportSuccess(servers)
    if (path === '/servers/leaderboard') return transportSuccess(leaderboardEntries)
    if (path === '/friends') {
      const query = typeof options.params?.query === 'string' ? options.params.query.trim().toLowerCase() : ''
      return transportSuccess(query
        ? friends.filter((friend) => friend.name.toLowerCase().includes(query) || friend.username.toLowerCase().includes(query))
        : friends)
    }
    if (path === '/friends/requests') return transportSuccess(friendRequests)

    const animalMatch = path.match(/^\/animals\/([^/]+)$/)
    if (animalMatch) return this.findById(animals, animalMatch[1], 'Animal')

    const serverChannelsMatch = path.match(/^\/servers\/([^/]+)\/channels$/)
    if (serverChannelsMatch) {
      const server = servers.find((item) => item.id === serverChannelsMatch[1])
      return server ? transportSuccess(server.channels) : transportFailure('ENDPOINT_UNAVAILABLE', `Server "${serverChannelsMatch[1]}" was not found.`)
    }

    const serverMatch = path.match(/^\/servers\/([^/]+)$/)
    if (serverMatch) return this.findById(servers, serverMatch[1], 'Server')

    const conversationMatch = path.match(/^\/friends\/([^/]+)\/conversation$/)
    if (conversationMatch) {
      const friend = friends.find((item) => item.id === conversationMatch[1])
      return friend
        ? transportSuccess(messagesByFriend[conversationMatch[1]] ?? [])
        : transportFailure('ENDPOINT_UNAVAILABLE', `Friend "${conversationMatch[1]}" was not found.`)
    }

    const friendMatch = path.match(/^\/friends\/([^/]+)$/)
    if (friendMatch) return this.findById(friends, friendMatch[1], 'Friend')

    return transportFailure('ENDPOINT_UNAVAILABLE', `GET ${path} is not available in the local transport.`)
  }

  private findById<T extends { id: string }>(items: readonly T[], id: string, label: string): TransportResponse<T> {
    const item = items.find((candidate) => candidate.id === id)
    return item
      ? transportSuccess(item)
      : transportFailure('ENDPOINT_UNAVAILABLE', `${label} "${id}" was not found.`)
  }
}
