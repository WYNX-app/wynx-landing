import { Moon, Sun, Monitor } from 'lucide-react'
import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const cycle = () => {
    setTheme(theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light')
  }
  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const label = theme === 'light' ? 'Claro' : theme === 'dark' ? 'Escuro' : 'Sistema'

  return (
    <button
      onClick={cycle}
      aria-label={`Tema: ${label}`}
      title={`Tema: ${label}`}
      className="grid h-9 w-9 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-subtle)]"
    >
      <Icon size={15} />
    </button>
  )
}