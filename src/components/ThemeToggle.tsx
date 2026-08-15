import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  function toggleTheme() {
    const nextTheme = !isDark

    document.documentElement.classList.toggle(
      'dark',
      nextTheme,
    )

    localStorage.setItem(
      'theme',
      nextTheme ? 'dark' : 'light',
    )

    setIsDark(nextTheme)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      className="rounded-full border border-zinc-200 bg-white p-2.5 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
    >
      {isDark ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  )
}

export default ThemeToggle