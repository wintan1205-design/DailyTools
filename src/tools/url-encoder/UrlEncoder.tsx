import { CodecTool } from '@/components/tool-page/CodecTool'
import type { Option } from '@/components/tool-page/form/OptionGroup'
import { convertUrl, type UrlMode } from './calc'

const MODES: Option<UrlMode>[] = [
  { value: 'encode', label: 'Encode URL' },
  { value: 'decode', label: 'Decode URL' },
]

const CONFIG = {
  encode: {
    inputLabel: 'Teks atau URL asli',
    placeholder: 'Contoh: Halo Dunia & UMKM!',
    outputLabel: 'Hasil encode',
    note: 'Spasi menjadi %20, & menjadi %26, dan karakter khusus lain diubah ke kode %XX (encodeURIComponent).',
  },
  decode: {
    inputLabel: 'Teks URL encode',
    placeholder: 'Contoh: Halo%20Dunia%20%26%20UMKM!',
    outputLabel: 'Hasil decode',
    note: 'Setiap kode %XX dikembalikan ke karakter aslinya (decodeURIComponent). Tanda + tidak diubah menjadi spasi.',
  },
}

export function UrlEncoder() {
  return (
    <CodecTool
      idPrefix="url"
      formLabel="Form URL encoder dan decoder"
      modes={MODES}
      config={CONFIG}
      convert={(text, mode) => convertUrl(text, mode)}
      shareTitle="Hasil URL Encoder"
    />
  )
}
