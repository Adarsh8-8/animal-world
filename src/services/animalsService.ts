import type { Animal } from '../data/models'
import { getTransportData, transport } from '../transport'
import { serviceFailure, serviceSuccess, type ServiceResult } from './serviceTypes'

export interface AnimalsService {
  getAnimals(): Promise<readonly Animal[]>
  getAnimalById(id: string): Promise<ServiceResult<Animal>>
}

export const animalsService: AnimalsService = {
  getAnimals: async () => getTransportData<readonly Animal[]>('/animals'),
  getAnimalById: async (id) => {
    const normalizedId = id.trim()
    if (!normalizedId) return serviceFailure('INVALID_IDENTIFIER', 'An animal identifier is required.')

    const response = await transport.get<Animal>(`/animals/${normalizedId}`)
    return response.ok
      ? serviceSuccess(response.data)
      : serviceFailure('NOT_FOUND', `Animal "${normalizedId}" was not found.`)
  },
}
