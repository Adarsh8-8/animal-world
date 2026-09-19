import { createClient, type AuthChangeEvent, type Session, type User } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: true, detectSessionInUrl: true, persistSession: true },
  })
  : null

/** Shared browser client for service-layer data adapters; never import this in UI. */
export const getSupabaseClient = () => supabase

export interface AnimalWorldProfile {
  avatar: string
  email: string | null
  /** Stable account identity derived from the provider's immutable user ID. */
  userId: string
  username: string
}

export type AuthResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string }

export interface SignUpResult {
  requiresEmailConfirmation: boolean
  session: Session | null
  user: User | null
}

export interface AuthService {
  signUpWithEmail(email: string, password: string): Promise<AuthResult<SignUpResult>>
  signInWithEmail(email: string, password: string): Promise<AuthResult<Session>>
  signInWithGoogle(): Promise<AuthResult<void>>
  signOut(): Promise<AuthResult<void>>
  getCurrentSession(): Promise<AuthResult<Session | null>>
  getCurrentUser(): Promise<AuthResult<User | null>>
  subscribeToAuthChanges(listener: (event: AuthChangeEvent, session: Session | null) => void): () => void
  updateAnimalWorldProfile(username: string, avatar: string): Promise<AuthResult<AnimalWorldProfile>>
}

const notConfigured = () => 'Authentication is not configured. Add the Supabase browser variables to .env.local.'
const friendlyError = (message: string) => {
  if (/invalid login credentials/i.test(message)) return 'Email or password is incorrect.'
  if (/email not confirmed/i.test(message)) return 'Please confirm your email before signing in.'
  return 'Authentication could not be completed. Please try again.'
}

export const validateAnimalWorldUsername = (username: string) => {
  const normalizedUsername = username.trim()
  if (!/^[A-Za-z0-9_]{3,24}$/.test(normalizedUsername)) {
    return { ok: false as const, message: 'Choose 3–24 letters, numbers, or underscores.' }
  }
  return { ok: true as const, username: normalizedUsername }
}

export const toAnimalWorldProfile = (user: User): AnimalWorldProfile | null => {
  const username = typeof user.user_metadata.animal_world_username === 'string'
    ? user.user_metadata.animal_world_username
    : ''
  if (!username) return null

  return {
    userId: user.id,
    username,
    avatar: typeof user.user_metadata.animal_world_avatar === 'string' ? user.user_metadata.animal_world_avatar : '🐾',
    email: user.email ?? null,
  }
}

export const authService: AuthService = {
  async signUpWithEmail(email, password) {
    if (!supabase) return { ok: false, message: notConfigured() }
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth` },
    })
    if (error) return { ok: false, message: friendlyError(error.message) }
    return { ok: true, data: { user: data.user, session: data.session, requiresEmailConfirmation: Boolean(data.user && !data.session) } }
  },
  async signInWithEmail(email, password) {
    if (!supabase) return { ok: false, message: notConfigured() }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.session) return { ok: false, message: friendlyError(error?.message ?? 'No session was created.') }
    return { ok: true, data: data.session }
  },
  async signInWithGoogle() {
    if (!supabase) return { ok: false, message: notConfigured() }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth` },
    })
    return error ? { ok: false, message: friendlyError(error.message) } : { ok: true, data: undefined }
  },
  async signOut() {
    if (!supabase) return { ok: false, message: notConfigured() }
    const { error } = await supabase.auth.signOut()
    return error ? { ok: false, message: friendlyError(error.message) } : { ok: true, data: undefined }
  },
  async getCurrentSession() {
    if (!supabase) return { ok: true, data: null }
    const { data, error } = await supabase.auth.getSession()
    return error ? { ok: false, message: friendlyError(error.message) } : { ok: true, data: data.session }
  },
  async getCurrentUser() {
    if (!supabase) return { ok: true, data: null }
    const { data, error } = await supabase.auth.getUser()
    return error ? { ok: false, message: friendlyError(error.message) } : { ok: true, data: data.user }
  },
  subscribeToAuthChanges(listener) {
    if (!supabase) return () => undefined
    const { data } = supabase.auth.onAuthStateChange((event, session) => listener(event, session))
    return () => data.subscription.unsubscribe()
  },
  async updateAnimalWorldProfile(username, avatar) {
    if (!supabase) return { ok: false, message: notConfigured() }
    const validation = validateAnimalWorldUsername(username)
    if (!validation.ok) return validation
    const { data: currentUser, error: currentUserError } = await supabase.auth.getUser()
    if (currentUserError || !currentUser.user) return { ok: false, message: friendlyError(currentUserError?.message ?? 'Please sign in to update your profile.') }
    const { error: profileError } = await supabase.from('profiles').upsert({
      user_id: currentUser.user.id,
      username: validation.username,
      avatar,
    }, { onConflict: 'user_id' })
    if (profileError) {
      if (profileError.code === '23505') return { ok: false, message: 'Username already exists' }
      return { ok: false, message: 'Profile could not be updated. Please try again.' }
    }
    const { data, error } = await supabase.auth.updateUser({
      data: { animal_world_username: validation.username, animal_world_avatar: avatar },
    })
    if (error || !data.user) return { ok: false, message: friendlyError(error?.message ?? 'Profile could not be updated.') }
    const profile = toAnimalWorldProfile(data.user)
    return profile ? { ok: true, data: profile } : { ok: false, message: 'Profile could not be updated.' }
  },
}
