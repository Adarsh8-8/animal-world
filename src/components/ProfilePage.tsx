interface ProfilePageProps {
  onHome: () => void
}

const stats = [
  ['Captured animals', '128'],
  ['Unique species', '42'],
  ['Battles', '36'],
  ['Trades', '14'],
]

export function ProfilePage({ onHome }: ProfilePageProps) {
  return (
    <main className="profile-page">
      <header className="profile-page__header">
        <button className="profile-page__home" type="button" onClick={onHome}>‹ Home</button>
        <h1>Profile</h1>
      </header>

      <section className="profile-page__content" aria-label="Player profile">
        <div className="profile-summary">
          <div className="profile-avatar" aria-label="Avatar placeholder">AW</div>
          <div><h2>Explorer Nova</h2><p>Level 12 · 2,450 / 3,000 XP</p></div>
        </div>
        <div className="profile-stats">
          {stats.map(([label, value]) => <div className="profile-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
        <div className="profile-section"><h2>Achievements</h2><p>Achievement progress placeholder</p></div>
        <div className="profile-section"><h2>Recent activity</h2><p>Recent player activity placeholder</p></div>
      </section>
    </main>
  )
}
