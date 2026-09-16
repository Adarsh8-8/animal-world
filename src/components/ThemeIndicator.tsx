import { useTheme } from '../context/ThemeContext'
import { Button } from './ui/Button'

export function ThemeIndicator() {
  const { theme, setTheme } = useTheme()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  return <Button className="theme-indicator" aria-label={`Switch to ${nextTheme} theme`} onClick={() => setTheme(nextTheme)}>{theme === 'dark' ? '☾' : '☼'}</Button>
}
