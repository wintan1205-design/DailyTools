import { KeyRound } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { formatNumber } from '@/lib/format'
import { CheckboxField } from '@/components/tool-page/form/CheckboxField'
import { FormActions } from '@/components/tool-page/form/FormActions'
import { IntegerInput } from '@/components/tool-page/form/IntegerInput'
import { ResultPanel, type ResultRow } from '@/components/tool-page/ResultPanel'
import {
  DEFAULT_LENGTH,
  DEFAULT_OPTIONS,
  generatePassword,
  MAX_LENGTH,
  MIN_LENGTH,
  passwordStrength,
  validateLength,
  validateOptions,
  type PasswordOptions,
} from './calc'

const TYPE_FIELDS: { key: keyof PasswordOptions; label: string; description: string }[] = [
  { key: 'upper', label: 'Huruf besar', description: 'A–Z' },
  { key: 'lower', label: 'Huruf kecil', description: 'a–z' },
  { key: 'digits', label: 'Angka', description: '0–9' },
  { key: 'symbols', label: 'Simbol', description: '!@#$%^&*()-_=+[]{}|;:,.<>?' },
]

const STRENGTH_NOTE = {
  Lemah: 'Mudah ditebak. Tambah panjang password atau aktifkan lebih banyak jenis karakter.',
  Sedang: 'Cukup untuk akun yang tidak penting. Untuk email atau bank, pakai minimal 12 karakter dengan semua jenis karakter.',
  Kuat: 'Sulit ditebak. Cocok untuk sebagian besar akun.',
  'Sangat Kuat': 'Sangat sulit ditebak, cocok untuk email, bank, dan akun penting.',
} as const

export function PasswordGenerator() {
  const [lengthText, setLengthText] = useState(String(DEFAULT_LENGTH))
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS)
  const [password, setPassword] = useState<string | null>(null)
  const [usedLength, setUsedLength] = useState(DEFAULT_LENGTH)
  const [usedOptions, setUsedOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS)
  const [showErrors, setShowErrors] = useState(false)
  const [revealSignal, setRevealSignal] = useState(0)

  const lengthCheck = validateLength(lengthText)
  const optionsError = validateOptions(options)
  const lengthError = !lengthCheck.ok && (showErrors || lengthText.trim() !== '') ? lengthCheck.error : undefined

  /** Membuat password baru dari isian saat ini. Mengembalikan false jika isian belum sah. */
  const regenerate = (len: ReturnType<typeof validateLength>, opts: PasswordOptions) => {
    if (!len.ok || validateOptions(opts)) {
      setPassword(null)
      return false
    }
    setPassword(generatePassword(len.length, opts))
    setUsedLength(len.length)
    setUsedOptions(opts)
    return true
  }

  // Password awal dibuat setelah halaman terbuka di browser (bukan saat prerender),
  // agar setiap pengunjung mendapat password yang berbeda.
  useEffect(() => {
    setPassword(generatePassword(DEFAULT_LENGTH, DEFAULT_OPTIONS))
  }, [])

  const setLength = (text: string) => {
    setLengthText(text)
    regenerate(validateLength(text), options)
  }

  const setOption = (key: keyof PasswordOptions) => (checked: boolean) => {
    const next = { ...options, [key]: checked }
    setOptions(next)
    regenerate(lengthCheck, next)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setShowErrors(true)
    if (regenerate(lengthCheck, options)) setRevealSignal((v) => v + 1)
    else if (!lengthCheck.ok) document.getElementById('password-length')?.focus()
  }

  const onReset = () => {
    setLengthText(String(DEFAULT_LENGTH))
    setOptions(DEFAULT_OPTIONS)
    setShowErrors(false)
    regenerate({ ok: true, length: DEFAULT_LENGTH }, DEFAULT_OPTIONS)
  }

  const sliderValue = lengthCheck.ok ? lengthCheck.length : DEFAULT_LENGTH
  const strength = password ? passwordStrength(usedLength, usedOptions) : null
  const rows: ResultRow[] | null =
    password && strength
      ? [
          { label: 'Kekuatan password', value: strength.level, primary: true },
          { label: 'Jumlah karakter', value: formatNumber(usedLength, 0) },
          { label: 'Variasi karakter', value: `${formatNumber(strength.poolSize, 0)} jenis` },
          { label: 'Perkiraan entropi', value: `${formatNumber(strength.bits, 0)} bit` },
        ]
      : null

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-8 [&>*]:min-w-0">
      <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Form password generator">
        <div>
          <IntegerInput
            id="password-length"
            label="Panjang password"
            value={lengthText}
            onChange={setLength}
            unit="karakter"
            error={lengthError}
            hint={`Antara ${MIN_LENGTH} dan ${MAX_LENGTH} karakter. Disarankan minimal 12.`}
            placeholder={String(DEFAULT_LENGTH)}
          />
          <input
            type="range"
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            step={1}
            value={sliderValue}
            onChange={(e) => setLength(e.target.value)}
            aria-label="Geser untuk mengatur panjang password"
            className="mt-3 h-8 w-full cursor-pointer accent-primary dark:accent-blue-400"
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="mb-1.5 block text-sm font-semibold text-ink dark:text-slate-100">Jenis karakter</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {TYPE_FIELDS.map((f) => (
              <CheckboxField
                key={f.key}
                id={`password-${f.key}`}
                label={f.label}
                description={f.description}
                checked={options[f.key]}
                onChange={setOption(f.key)}
              />
            ))}
          </div>
          <CheckboxField
            id="password-ambiguous"
            label="Hindari karakter mirip"
            description="Tanpa 0, O, 1, l, dan I agar mudah dibaca dan diketik ulang."
            checked={options.avoidAmbiguous}
            onChange={setOption('avoidAmbiguous')}
          />
          {optionsError && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {optionsError}
            </p>
          )}
        </fieldset>

        <FormActions submitLabel="Buat Password" submitIcon={KeyRound} onReset={onReset} />
      </form>

      <ResultPanel
        rows={rows}
        output={password ? { label: 'Password baru', text: password, code: true } : undefined}
        explanation={
          strength
            ? `${STRENGTH_NOTE[strength.level]} Password dibuat di perangkatmu dengan pengacak kriptografis (crypto.getRandomValues), tidak dikirim ke server, dan tidak disimpan. Tombol Salin hasil hanya menyalin password-nya saja.`
            : undefined
        }
        emptyText="Atur panjang dan pilih minimal satu jenis karakter. Password baru akan muncul di sini."
        shareText={password ?? undefined}
        allowShare={false}
        revealSignal={revealSignal}
      />
    </div>
  )
}
