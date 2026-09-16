import { useEffect, useState } from 'react'
import { authService, useAuth } from '../auth'
import { friendsService } from '../services'
import { Button } from './ui/Button'

interface ProfilePageProps {
  onHome: () => void
  onAuth: () => void
}

export function ProfilePage({ onHome, onAuth }: ProfilePageProps) {
  const { isAuthenticated, profile } = useAuth()
  const [friendCount, setFriendCount] = useState(0)
  useEffect(() => {
    if (!isAuthenticated) { setFriendCount(0); return }
    void friendsService.getFriends().then((friends) => setFriendCount(friends.length)).catch(() => setFriendCount(0))
  }, [isAuthenticated])
  const name = profile?.username ?? 'Animal World Explorer'
  const initials = profile?.avatar ?? '🐾'
  const stats = ['Captured Animals', 'Unique Species', 'Battles', 'Trades'].map((label) => ({ label, value: '0' })).concat({ label: 'Friends', value: String(friendCount) })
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
        <div className="profile-section"><h2>Achievements</h2><p>No achievements yet.</p></div>
        <div className="profile-section"><h2>Recent activity</h2><p>No recent activity yet.</p></div>
      </section>
    </main>
  )
}
