import { Search, X } from 'lucide-react'
import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  value: string
  onValueChange: (value: string) => void
  size?: 'md' | 'lg'
}

export const SearchInput = forwardRef<HTMLInputElement, Props>(function SearchInput(
  { value, onValueChange, size = 'md', className, ...rest },
  ref,
) {
  return (
    <div className={cn('relative flex items-center', className)}>
      <Search
        className={cn('pointer-events-none absolute left-4 text-slate-400', size === 'lg' ? 'size-5' : 'size-[18px]')}
        aria-hidden
      />
      <input
        ref={ref}
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        maxLength={80}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className={cn(
          'w-full appearance-none rounded-2xl border border-slate-200 bg-white text-ink placeholder:text-slate-500 transition-shadow outline-none focus:border-primary focus:ring-4 focus:ring-primary/15 dark:border-slate-700 dark:bg-night-card dark:text-white dark:placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden',
          // 16px minimal agar iPhone tidak zoom otomatis saat input disentuh.
          size === 'lg' ? 'h-14 pr-12 pl-12 text-base' : 'h-12 pr-11 pl-11 text-base',
        )}
        {...rest}
      />
      {value && (
        <button
          type="button"
          onClick={() => onValueChange('')}
          className="absolute right-2 flex size-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          aria-label="Hapus pencarian"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}
    </div>
  )
})
