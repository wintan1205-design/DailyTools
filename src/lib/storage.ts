/**
 * Penyimpanan kecil berbasis localStorage yang aman dipakai saat prerender (SSR).
 * - Saat build (tidak ada `window`), selalu memakai nilai bawaan.
 * - Data yang rusak atau tidak valid otomatis diabaikan.
 * - Perubahan disinkronkan antar-tab lewat event `storage`.
 */

export const STORAGE_KEYS = {
  theme: 'dailytools:theme',
  favorites: 'dailytools:favorites',
  recent: 'dailytools:recent',
} as const

const isBrowser = typeof window !== 'undefined'

export function readStorage(key: string): string | null {
  if (!isBrowser) return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null // mis. mode private / storage diblokir
  }
}

export function writeStorage(key: string, value: string | null): void {
  if (!isBrowser) return
  try {
    if (value === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, value)
  } catch {
    // Abaikan: penyimpanan penuh atau diblokir. Fitur tetap berjalan tanpa menyimpan.
  }
}

export interface Store<T> {
  get: () => T
  getServer: () => T
  set: (next: T) => void
  subscribe: (listener: () => void) => () => void
}

/** Membuat store localStorage dengan validasi data. */
export function createStore<T>(
  key: string,
  fallback: T,
  parse: (raw: unknown) => T,
): Store<T> {
  const listeners = new Set<() => void>()
  let cachedRaw: string | null | undefined
  let cachedValue: T = fallback

  const get = (): T => {
    const raw = readStorage(key)
    if (raw === cachedRaw) return cachedValue
    cachedRaw = raw
    if (raw === null) {
      cachedValue = fallback
    } else {
      try {
        cachedValue = parse(JSON.parse(raw))
      } catch {
        cachedValue = fallback
      }
    }
    return cachedValue
  }

  const emit = () => listeners.forEach((l) => l())

  if (isBrowser) {
    window.addEventListener('storage', (e) => {
      if (e.key === key || e.key === null) emit()
    })
  }

  return {
    get,
    getServer: () => fallback,
    set: (next) => {
      writeStorage(key, JSON.stringify(next))
      emit()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

/** Parser untuk daftar slug: hanya string unik yang dikenali. */
export function parseSlugList(isKnown: (slug: string) => boolean, max: number) {
  return (raw: unknown): string[] => {
    if (!Array.isArray(raw)) return []
    const out: string[] = []
    for (const item of raw) {
      if (typeof item === 'string' && isKnown(item) && !out.includes(item)) out.push(item)
      if (out.length >= max) break
    }
    return out
  }
}
