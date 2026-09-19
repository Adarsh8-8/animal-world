import { useEffect, useState, type FormEvent } from 'react'
import { authService, useAuth } from '../auth'
import { friendsService, profileService } from '../services'
import { Button } from './ui/Button'

interface ProfilePageProps {
  onHome: () => void
  onAuth: () => void
}

export function ProfilePage({ onHome, onAuth }: ProfilePageProps) {
  const { isAuthenticated, profile, refreshAuthState } = useAuth()
  const [friendCount, setFriendCount] = useState(0)
  const [username, setUsername] = useState('')
  const [usernameMessage, setUsernameMessage] = useState<string | null>(null)
  const [usernameHasError, setUsernameHasError] = useState(false)
  const [isSavingUsername, setIsSavingUsername] = useState(false)
  useEffect(() => {
    if (!isAuthenticated) { setFriendCount(0); return }
    void friendsService.getFriends().then((friends) => setFriendCount(friends.length)).catch(() => setFriendCount(0))
  }, [isAuthenticated])
  useEffect(() => { setUsername(profile?.username ?? '') }, [profile?.username])
  const name = profile?.username ?? 'Animal World Explorer'
  const initials = profile?.avatar ?? '🐾'
  const stats = ['Captured Animals', 'Unique Species', 'Battles', 'Trades'].map((label) => ({ label, value: '0' })).concat({ label: 'Friends', value: String(friendCount) })
  const saveUsername = async (event: FormEvent) => {
    event.preventDefault()
    if (!profile) return
    setIsSavingUsername(true)
    setUsernameMessage(null)
    setUsernameHasError(false)
    const result = await profileService.updateProfile(username, profile.avatar)
    setIsSavingUsername(false)
    if (!result.ok) { setUsernameMessage(result.message); setUsernameHasError(true); return }
    await refreshAuthState()
    setUsernameMessage('Username updated.')
  }
  return (
    <main className="profile-page">
      <header className="profile-page__header">
        <Button className="profile-page__home" onClick={onHome}>‹ Home</Button>
        <h1>Profile</h1>
      </header>

      <section className="profile-page__content" aria-label="Player profile">
        <div className="profile-summary">
          <div className="profile-avatar" aria-label="Profile avatar">{initials}</div>
          <div><h2>{name}</h2><p>{isAuthenticated ? profile?.email ?? 'Signed in' : 'Sign in to create your profile'}</p></div>
          <Button className="profile-auth-action" onClick={() => { if (isAuthenticated) void authService.signOut(); else onAuth() }}>{isAuthenticated ? 'Log out' : 'Sign in'}</Button>
        </div>
        <div className="profile-stats">
          {stats.map(({ label, value }) => <div className="profile-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
        {isAuthenticated && profile ? <section className="profile-section"><h2>Edit username</h2><p>Your username is visible to other Animal World players.</p><form className="profile-username-form" onSubmit={(event) => void saveUsername(event)}><label>Username<input autoComplete="username" maxLength={24} minLength={3} onChange={(event) => setUsername(event.target.value)} pattern="[A-Za-z0-9_]{3,24}" required value={username} /></label><Button disabled={isSavingUsername || username.trim() === profile.username} type="submit">{isSavingUsername ? 'Saving…' : 'Save username'}</Button></form>{usernameMessage ? <p className={`profile-username-message${usernameHasError ? ' profile-username-message--error' : ''}`} role="status">{usernameMessage}</p> : null}</section> : null}
        <div className="profile-section"><h2>Achievements</h2><p>No achievements yet.</p></div>
        <div className="profile-section"><h2>Recent activity</h2><p>No recent activity yet.</p></div>
      </section>
    </main>
  )
}
