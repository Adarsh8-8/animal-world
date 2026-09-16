import { LocalTransport } from './localTransport'
import { TransportRequestError, type Transport, type TransportRequestOptions } from './types'

/** Change this factory's implementation when a real API transport is introduced. */
export const createTransport = (): Transport => new LocalTransport()

export const transport = createTransport()

/** Convenience read for service methods whose established contract returns data directly. */
export const getTransportData = async <T>(path: string, options?: TransportRequestOptions): Promise<T> => {
  const response = await transport.get<T>(path, options)
  if (!response.ok) throw new TransportRequestError(response.error)
  return response.data
}

export { LocalTransport } from './localTransport'
export {
  TransportRequestError,
  transportFailure,
  transportSuccess,
  type Transport,
  type TransportError,
  type TransportErrorCode,
  type TransportMethod,
  type TransportParameters,
  type TransportRequest,
  type TransportRequestOptions,
  type TransportResponse,
} from './types'
