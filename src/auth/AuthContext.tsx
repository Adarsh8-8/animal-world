import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { authService, toAnimalWorldProfile, type AnimalWorldProfile } from './authService'

interface AuthContextValue {
  isAuthenticated: boolean
  isLoading: boolean
  profile: AnimalWorldProfile | null
  session: Session | null
  user: User | null
  refreshAuthState: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshAuthState = useCallback(async () => {
    const result = await authService.getCurrentSession()
    setSession(result.ok ? result.data : null)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    void refreshAuthState()
    return authService.subscribeToAuthChanges((_event, nextSession) => {
      setSession(nextSession)
      setIsLoading(false)
    })
  }, [refreshAuthState])

  const user = session?.user ?? null
  const value = useMemo(() => ({
    isAuthenticated: Boolean(user),
    isLoading,
    profile: user ? toAnimalWorldProfile(user) : null,
    session,
    user,
    refreshAuthState,
  }), [isLoading, refreshAuthState, session, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
