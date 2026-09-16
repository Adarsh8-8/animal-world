import { useState } from 'react'
import { Modal } from './ui/Modal'
import { Button } from './ui/Button'
import { playStatistics, weeklyActivity } from '../data/timerData'

interface TimerPageProps {
  onHome: () => void
}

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
        <Button onClick={onHome}>‹ Back</Button>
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
          <Button className="claim-button" onClick={() => setShowReward(true)} disabled={claimed}>{claimed ? 'REWARD CLAIMED' : 'CLAIM REWARD'}</Button>
        </section>

        <section className="timer-section timer-history"><h2>Activity History</h2><div>{weeklyActivity.map(({ label, value }) => <p key={label}><span>{label}</span><strong>{value}</strong></p>)}</div></section>
        <section className="timer-section timer-statistics"><h2>Play Statistics</h2><div>{playStatistics.map(({ label, value }) => <p key={label}><span>{label}</span><strong>{value}</strong></p>)}</div></section>
        <section className="timer-section time-capsule"><h2>Time Capsule</h2><p>You have spent <strong>126h 48m</strong> in Animal World.</p><p>You discovered <strong>742 species</strong> during that time.</p></section>
      </div>

      <Modal ariaLabelledby="reward-title" className="reward-overlay" contentClassName="reward-dialog" onClose={() => setShowReward(false)} open={showReward} showCloseButton={false} unstyled><h2 id="reward-title">Daily Reward</h2><p>Day 7 Reward</p><div className="reward-ticket">🎟<span>Animal Ticket</span></div><div><Button onClick={() => setShowReward(false)}>Later</Button><Button className="claim-button" onClick={claimReward}>Claim</Button></div></Modal>
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div><span>{label}</span><strong>{value}</strong></div>
}
