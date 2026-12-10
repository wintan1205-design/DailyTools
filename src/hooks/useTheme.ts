import { useCallback, useSyncExternalStore } from 'react'
import { STORAGE_KEYS, writeStorage } from '@/lib/storage'

export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()

function getTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0F172A' : '#FFFFFF')
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * Tema terang/gelap. Tema awal dipasang oleh skrip kecil di index.html
 * (sebelum halaman tampil) agar tidak ada kedipan warna.
 */
export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => 'light')

  const toggleTheme = useCallback(() => {
    const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
    writeStorage(STORAGE_KEYS.theme, next)
    applyTheme(next)
  }, [])

  return { theme, toggleTheme }
}
