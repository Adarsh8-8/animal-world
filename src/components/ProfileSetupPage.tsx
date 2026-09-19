import { useState, type FormEvent } from 'react'
import { authService, useAuth } from '../auth'
import { Button } from './ui'

const avatars = ['🐺', '🦊', '🐯', '🦜', '🐼', '🐋']

export function ProfileSetupPage({ onComplete }: { onComplete: () => void }) {
  const { refreshAuthState, user } = useAuth()
  const [username, setUsername] = useState('')
  const [avatar, setAvatar] = useState(avatars[0])
  const [message, setMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    setMessage(null)
    const result = await authService.updateAnimalWorldProfile(username, avatar)
    setIsSubmitting(false)
    if (!result.ok) { setMessage(result.message); return }
    await refreshAuthState()
    onComplete()
  }

  return <main className="auth-page"><section className="auth-card" aria-labelledby="setup-title">
    <span className="auth-mark" aria-hidden="true">♛</span><p className="auth-eyebrow">Animal World account</p>
    <h1 id="setup-title">Choose your explorer identity</h1><p className="auth-intro">This appears in Animal World. Your secure account ID remains separate.</p>
    <form className="auth-form" onSubmit={submit}>
      <label>Username<input autoComplete="username" maxLength={24} onChange={(event) => setUsername(event.target.value)} pattern="[A-Za-z0-9_]{3,24}" required value={username} /></label>
      <span className="auth-hint">3–24 letters, numbers, or underscores</span>
      <fieldset className="avatar-picker"><legend>Choose an avatar</legend><div>{avatars.map((item) => <button aria-label={`Use ${item} as your avatar`} aria-pressed={avatar === item} className={avatar === item ? 'is-selected' : ''} key={item} onClick={() => setAvatar(item)} type="button">{item}</button>)}</div></fieldset>
      {message ? <p className="auth-message auth-message--error" role="status">{message}</p> : null}
      <Button disabled={isSubmitting || !user} type="submit" variant="primary">{isSubmitting ? 'Saving…' : 'Enter Animal World'}</Button>
    </form>
  </section></main>
}
