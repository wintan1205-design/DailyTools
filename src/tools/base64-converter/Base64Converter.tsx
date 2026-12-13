import { CodecTool } from '@/components/tool-page/CodecTool'
import type { Option } from '@/components/tool-page/form/OptionGroup'
import { convertBase64, type Base64Mode } from './calc'

const MODES: Option<Base64Mode>[] = [
  { value: 'encode', label: 'Encode ke Base64' },
  { value: 'decode', label: 'Decode dari Base64' },
]

const CONFIG = {
  encode: {
    inputLabel: 'Teks asli',
    placeholder: 'Contoh: DailyToolsID',
    outputLabel: 'Hasil Base64',
    note: 'Teks diubah ke byte UTF-8 lalu ke Base64, jadi huruf beraksen dan emoji tetap aman.',
  },
  decode: {
    inputLabel: 'Teks Base64',
    placeholder: 'Contoh: RGFpbHlUb29sc0lE',
    outputLabel: 'Hasil decode (teks asli)',
    note: 'Spasi dan Enter di dalam Base64 dibuang otomatis sebelum di-decode, lalu byte dibaca sebagai teks UTF-8.',
  },
}

export function Base64Converter() {
  return (
    <CodecTool
      idPrefix="base64"
      formLabel="Form Base64 converter"
      modes={MODES}
      config={CONFIG}
      convert={(text, mode) => convertBase64(text, mode)}
      shareTitle="Hasil Base64 Converter"
    />
  )
}
