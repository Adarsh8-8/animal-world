export type TransportMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

export type TransportParameters = Record<string, string | number | boolean | undefined>

/** Metadata is kept at the transport boundary so future auth can be added centrally. */
export interface TransportRequestOptions<TBody = unknown> {
  body?: TBody
  headers?: Readonly<Record<string, string>>
  metadata?: {
    authorizationToken?: string
  }
  params?: TransportParameters
}

export interface TransportRequest<TBody = unknown> extends TransportRequestOptions<TBody> {
  method: TransportMethod
  path: string
}

export type TransportErrorCode =
  | 'NETWORK_FAILURE'
  | 'ENDPOINT_UNAVAILABLE'
  | 'INVALID_RESPONSE'
  | 'TRANSPORT_FAILURE'

export interface TransportError {
  code: TransportErrorCode
  message: string
}

export type TransportResponse<T> =
  | { ok: true; data: T; status: number }
  | { ok: false; error: TransportError; status?: number }

export interface Transport {
  request<TResponse, TBody = unknown>(request: TransportRequest<TBody>): Promise<TransportResponse<TResponse>>
  get<TResponse>(path: string, options?: TransportRequestOptions): Promise<TransportResponse<TResponse>>
  post<TResponse, TBody = unknown>(path: string, options?: TransportRequestOptions<TBody>): Promise<TransportResponse<TResponse>>
  put<TResponse, TBody = unknown>(path: string, options?: TransportRequestOptions<TBody>): Promise<TransportResponse<TResponse>>
  delete<TResponse>(path: string, options?: TransportRequestOptions): Promise<TransportResponse<TResponse>>
}

export class TransportRequestError extends Error {
  constructor(public readonly transportError: TransportError) {
    super(transportError.message)
    this.name = 'TransportRequestError'
  }
}

export const transportFailure = (code: TransportErrorCode, message: string): TransportResponse<never> => ({
  ok: false,
  error: { code, message },
})

export const transportSuccess = <T>(data: T, status = 200): TransportResponse<T> => ({ ok: true, data, status })
