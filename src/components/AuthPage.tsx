import { useState, type FormEvent } from 'react'
import { authService } from '../auth'
import { Button } from './ui'

interface AuthPageProps { onHome: () => void; onAuthenticated: () => void }

export function AuthPage({ onHome, onAuthenticated }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (mode === 'signup' && password !== confirmation) { setMessage('Passwords do not match.'); return }
    setIsSubmitting(true)
    setMessage(null)
    if (mode === 'signup') {
      const result = await authService.signUpWithEmail(email, password)
      setIsSubmitting(false)
      if (!result.ok) { setMessage(result.message); return }
      if (result.data.requiresEmailConfirmation) {
        setMessage('Check your email to confirm your account, then sign in.')
        return
      }
      onAuthenticated()
      return
    }
    const result = await authService.signInWithEmail(email, password)
    setIsSubmitting(false)
    if (!result.ok) { setMessage(result.message); return }
    onAuthenticated()
  }

  const google = async () => {
    setIsSubmitting(true)
    setMessage(null)
    const result = await authService.signInWithGoogle()
    if (!result.ok) { setMessage(result.message); setIsSubmitting(false) }
  }

  const changeMode = () => { setMode((current) => current === 'login' ? 'signup' : 'login'); setMessage(null) }
  const creatingAccount = mode === 'signup'
  return <main className="auth-page"><section className="auth-card" aria-labelledby="auth-title">
    <Button className="auth-home" onClick={onHome}>‹ Home</Button>
    <span className="auth-mark" aria-hidden="true">♛</span><p className="auth-eyebrow">Animal World</p>
    <h1 id="auth-title">{creatingAccount ? 'Create your account' : 'Welcome back'}</h1>
    <p className="auth-intro">{creatingAccount ? 'Choose a secure login to begin your adventure.' : 'Sign in to continue your Animal World journey.'}</p>
    <form className="auth-form" onSubmit={submit}>
      <label>Email<input autoComplete="email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} /></label>
      <label>Password<input autoComplete={creatingAccount ? 'new-password' : 'current-password'} minLength={6} onChange={(event) => setPassword(event.target.value)} required type="password" value={password} /></label>
      {creatingAccount ? <label>Confirm password<input autoComplete="new-password" minLength={6} onChange={(event) => setConfirmation(event.target.value)} required type="password" value={confirmation} /></label> : null}
      {message ? <p className="auth-message" role="status">{message}</p> : null}
      <Button disabled={isSubmitting} type="submit" variant="primary">{isSubmitting ? 'Please wait…' : creatingAccount ? 'Create Account' : 'Sign In'}</Button>
    </form>
    <div className="auth-divider"><span />or<span /></div>
    <Button className="auth-google" disabled={isSubmitting} onClick={() => { void google() }}>G&nbsp;&nbsp;Continue with Google</Button>
    <p className="auth-switch">{creatingAccount ? 'Already have an account?' : 'New to Animal World?'} <button onClick={changeMode} type="button">{creatingAccount ? 'Sign in' : 'Create an account'}</button></p>
  </section></main>
}
