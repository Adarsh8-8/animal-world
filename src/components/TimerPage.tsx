import { useState } from 'react'

interface TimerPageProps {
  onHome: () => void
}

const activity = [['Monday', '02h 14m'], ['Tuesday', '03h 41m'], ['Wednesday', '01h 52m'], ['Thursday', '04h 08m'], ['Friday', '02h 37m']]
const playStats = [['Average Daily Time', '02h 18m'], ['Longest Session', '05h 41m'], ['Current Streak', '6 days'], ['Longest Streak', '18 days']]

export function TimerPage({ onHome }: TimerPageProps) {
  const [showReward, setShowReward] = useState(false)
  const [claimed, setClaimed] = useState(false)

  const claimReward = () => {
    setClaimed(true)
    setShowReward(false)
  }

  return (
    <main className="timer-page">
      <header className="timer-page__header">
        <button type="button" onClick={onHome}>‹ Back</button>
        <h1>⏱ Watch</h1>
      </header>

      <div className="timer-page__grid">
        <section className="play-time-section">
          <span>Play Time</span>
          <strong>02:37:14</strong>
          <small>Today</small>
        </section>

        <section className="time-stats" aria-label="Time statistics">
          <Stat label="Today" value="02h 37m" />
          <Stat label="This Week" value="14h 22m" />
          <Stat label="Total" value="126h 48m" />
        </section>

        <section className="check-in-section">
          <div><h2>Daily Check-in</h2><p>Keep your adventure streak going.</p></div>
          <div className="check-in-days" aria-label="Seven day check-in progress">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => <div className={`check-in-day${day === 7 ? ' check-in-day--reward' : ''}`} key={day}><span>Day {day}</span><strong>{day === 7 ? '🎁' : '✓'}</strong></div>)}
          </div>
          <button className="claim-button" type="button" onClick={() => setShowReward(true)} disabled={claimed}>{claimed ? 'REWARD CLAIMED' : 'CLAIM REWARD'}</button>
        </section>

        <section className="timer-section timer-history"><h2>Activity History</h2><div>{activity.map(([day, value]) => <p key={day}><span>{day}</span><strong>{value}</strong></p>)}</div></section>
        <section className="timer-section timer-statistics"><h2>Play Statistics</h2><div>{playStats.map(([label, value]) => <p key={label}><span>{label}</span><strong>{value}</strong></p>)}</div></section>
        <section className="timer-section time-capsule"><h2>Time Capsule</h2><p>You have spent <strong>126h 48m</strong> in Animal World.</p><p>You discovered <strong>742 species</strong> during that time.</p></section>
      </div>

      {showReward ? <div className="reward-overlay" role="dialog" aria-modal="true" aria-labelledby="reward-title"><section className="reward-dialog"><h2 id="reward-title">Daily Reward</h2><p>Day 7 Reward</p><div className="reward-ticket">🎟<span>Animal Ticket</span></div><div><button type="button" onClick={() => setShowReward(false)}>Later</button><button className="claim-button" type="button" onClick={claimReward}>Claim</button></div></section></div> : null}
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div><span>{label}</span><strong>{value}</strong></div>
}
