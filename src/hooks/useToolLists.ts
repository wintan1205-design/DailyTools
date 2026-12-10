import { useCallback, useSyncExternalStore } from 'react'
import { TOOL_MAP } from '@/data/tools'
import { createStore, parseSlugList, STORAGE_KEYS } from '@/lib/storage'

const isKnownTool = (slug: string) => slug in TOOL_MAP

const MAX_FAVORITES = 50
const MAX_RECENT = 8

const favoritesStore = createStore<string[]>(
  STORAGE_KEYS.favorites,
  [],
  parseSlugList(isKnownTool, MAX_FAVORITES),
)

const recentStore = createStore<string[]>(
  STORAGE_KEYS.recent,
  [],
  parseSlugList(isKnownTool, MAX_RECENT),
)

/** Daftar tools favorit yang disimpan di localStorage. */
export function useFavorites() {
  const favorites = useSyncExternalStore(favoritesStore.subscribe, favoritesStore.get, favoritesStore.getServer)

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites])

  const toggleFavorite = useCallback((slug: string) => {
    if (!isKnownTool(slug)) return
    const current = favoritesStore.get()
    favoritesStore.set(
      current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current].slice(0, MAX_FAVORITES),
    )
  }, [])

  return { favorites, isFavorite, toggleFavorite }
}

/** Riwayat tools yang terakhir dibuka (terbaru di depan). */
export function useRecentTools() {
  const recent = useSyncExternalStore(recentStore.subscribe, recentStore.get, recentStore.getServer)
  const clearRecent = useCallback(() => recentStore.set([]), [])
  return { recent, clearRecent }
}

/**
 * Catat bahwa sebuah tools dibuka.
 * Dipanggil oleh halaman tools mulai Phase 2.
 */
export function addRecentTool(slug: string): void {
  if (!isKnownTool(slug)) return
  const current = recentStore.get().filter((s) => s !== slug)
  recentStore.set([slug, ...current].slice(0, MAX_RECENT))
}
