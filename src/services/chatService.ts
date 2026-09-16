import type { ChatMessage } from '../data/models'
import { transport } from '../transport'
import { serviceFailure, serviceSuccess, type ServiceResult } from './serviceTypes'

export interface ChatService {
  getConversation(friendId: string): Promise<ServiceResult<readonly ChatMessage[]>>
}

export const chatService: ChatService = {
  getConversation: async (friendId) => {
    const normalizedId = friendId.trim()
    if (!normalizedId) return serviceFailure('INVALID_IDENTIFIER', 'A friend identifier is required.')
    const response = await transport.get<readonly ChatMessage[]>(`/friends/${normalizedId}/conversation`)
    return response.ok
      ? serviceSuccess(response.data)
      : serviceFailure('NOT_FOUND', `Friend "${normalizedId}" was not found.`)
  },
}
