import { useTheme } from '../context/ThemeContext'

export function ThemeIndicator() {
  const { theme, setTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  return <button className="theme-indicator" type="button" aria-label={`Switch to ${nextTheme} theme`} onClick={() => setTheme(nextTheme)}>{theme === 'dark' ? '☾' : '☼'}</button>
}
