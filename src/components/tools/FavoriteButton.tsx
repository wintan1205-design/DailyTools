import { Star } from 'lucide-react'
import { useFavorites } from '@/hooks/useToolLists'
import { cn } from '@/lib/cn'

export function FavoriteButton({ slug, name }: { slug: string; name: string }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(slug)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(slug)
      }}
      aria-pressed={active}
      aria-label={active ? `Hapus ${name} dari favorit` : `Tambahkan ${name} ke favorit`}
      title={active ? 'Hapus dari favorit' : 'Tambah ke favorit'}
      className={cn(
        'relative z-10 -m-1.5 flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors',
        active
          ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10'
          : 'text-slate-300 hover:bg-slate-100 hover:text-slate-500 dark:text-slate-600 dark:hover:bg-slate-700/60 dark:hover:text-slate-300',
      )}
    >
      <Star className="size-[18px]" fill={active ? 'currentColor' : 'none'} aria-hidden />
    </button>
  )
}
