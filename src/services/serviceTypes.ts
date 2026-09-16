/**
 * Shared result contract for service calls. Local services resolve immediately
 * today, while keeping a stable shape for an eventual remote implementation.
 */
export type ServiceErrorCode = 'INVALID_IDENTIFIER' | 'NOT_FOUND' | 'UNAVAILABLE'

export interface ServiceError {
  code: ServiceErrorCode
  message: string
}

export type ServiceResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ServiceError }

export const serviceSuccess = <T>(data: T): ServiceResult<T> => ({ ok: true, data })

export const serviceFailure = (code: ServiceErrorCode, message: string): ServiceResult<never> => ({
  ok: false,
  error: { code, message },
})
