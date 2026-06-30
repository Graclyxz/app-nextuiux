'use client'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@nextui-ux/react'

const THEMES = [
  { id: 'classic-light', label: 'Claro' },
  { id: 'classic-dark', label: 'Oscuro' },
  { id: 'purple-night', label: 'Morado' },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  // Theme is unknown during SSR and the first client render; gate the active
  // highlight on mount so server and client markup match.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div role="group" aria-label="Theme" className="flex gap-1">
      {THEMES.map((t) => (
        <Button
          key={t.id}
          intent={mounted && theme === t.id ? 'default' : 'ghost'}
          aria-pressed={mounted && theme === t.id}
          size="sm"
          onClick={() => setTheme(t.id)}
        >
          {t.label}
        </Button>
      ))}
    </div>
  )
}
