import { Plus, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from './Button'

interface RowCardProps {
  /** Judul baris, misalnya "Semester 1". */
  title: string
  onRemove: () => void
  /** Baris terakhir tidak boleh dihapus (minimal 1 baris). */
  canRemove: boolean
  children: ReactNode
}

/** Satu baris pada daftar dinamis (semester, mata kuliah, komponen nilai). */
export function RowCard({ title, onRemove, canRemove, children }: RowCardProps) {
  return (
    <fieldset className="relative min-w-0 rounded-xl border border-slate-200/90 bg-surface p-3 sm:p-4 dark:border-white/[0.07] dark:bg-night-raised/60">
      <legend className="float-left mb-1.5 w-full pr-12 text-[15px] leading-10 font-bold text-ink dark:text-cream">{title}</legend>
      <button
        type="button"
        onClick={onRemove}
        disabled={!canRemove}
        aria-label={`Hapus ${title}`}
        title={canRemove ? `Hapus ${title}` : 'Minimal 1 baris'}
        className="absolute top-3 right-2 inline-flex size-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-35 sm:top-4 sm:right-3 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
      >
        <Trash2 className="size-[18px]" aria-hidden />
      </button>
      <div className="clear-both">{children}</div>
    </fieldset>
  )
}

interface AddRowButtonProps {
  /** Contoh: "Tambah Semester". */
  label: string
  onAdd: () => void
  count: number
  max: number
  /** Contoh: "semester". */
  noun: string
}

/** Tombol "+ Tambah …" dengan batas jumlah baris. */
export function AddRowButton({ label, onAdd, count, max, noun }: AddRowButtonProps) {
  const full = count >= max
  return (
    <div>
      <Button variant="secondary" onClick={onAdd} disabled={full} className="w-full gap-1.5">
        <Plus className="size-[18px] shrink-0" aria-hidden />
        {label}
      </Button>
      <p className="mt-1.5 text-center text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
        {full ? `Sudah mencapai batas maksimal ${max} ${noun}.` : `${count} dari maksimal ${max} ${noun}.`}
      </p>
    </div>
  )
}
