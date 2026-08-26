import { useTheme } from '../context/ThemeContext'

interface SettingsPageProps {
  onHome: () => void
}

export function SettingsPage({ onHome }: SettingsPageProps) {
  const { theme, setTheme } = useTheme()
  return <main className="settings-page">
    <header className="settings-page__header"><button type="button" onClick={onHome}>‹ Home</button><h1>Settings</h1></header>
    <section className="settings-page__content">
      <div className="settings-section"><div><span className="settings-section__eyebrow">🎨 Appearance</span><h2>Theme Mode</h2><p>Choose how Animal World looks across the app.</p></div>
        <div className="theme-toggle" role="group" aria-label="Theme mode">
          <button className={theme === 'light' ? 'is-active' : ''} type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>Light</button>
          <button className={theme === 'dark' ? 'is-active' : ''} type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>Dark</button>
          <span className={`theme-toggle__thumb theme-toggle__thumb--${theme}`} aria-hidden="true" />
        </div>
      </div>
    </section>
  </main>
}
