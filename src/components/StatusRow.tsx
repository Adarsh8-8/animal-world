import { StatusCircle } from './ui/StatusCircle'
import { useAuth } from '../auth'

export function StatusRow() {
  const { profile } = useAuth()
  return (
    <section className="status-row" aria-label="Status stories">
      {profile ? <StatusCircle avatar={profile.avatar} label="Your Story" showAddButton /> : null}
    </section>
  )
}
