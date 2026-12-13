import type { ToolPageContent } from '@/tools/types'

export const textReverserContent: ToolPageContent = {
  slug: 'text-reverser',
  seoTitle: 'Text Reverser: Balik Teks per Huruf, Urutan Kata, atau Urutan Baris',
  seoDescription:
    'Balik urutan huruf, urutan kata, atau urutan baris dari teks apa pun secara instan. Emoji tetap utuh, hasil bisa langsung disalin. Gratis tanpa daftar.',
  intro:
    'Balik teks dengan tiga cara: membalik semua huruf dari belakang, membalik urutan kata dalam kalimat, atau membalik urutan baris dari bawah ke atas. Cocok untuk permainan kata, mengecek palindrom, atau membalik daftar.',
  howTo: [
    'Ketik atau tempel teks di kolom Teks.',
    'Pilih mode: Balik Karakter, Balik Urutan Kata, atau Balik Urutan Baris.',
    'Tekan Balik teks. Teks hasil muncul di bagian Hasil.',
    'Ganti mode kapan saja, hasil langsung diperbarui.',
    'Tekan Salin hasil untuk menyalin seluruh teks hasil.',
  ],
  examples: [
    {
      title: 'Balik Karakter',
      description: 'Input: "DailyToolsID"',
      rows: [
        { label: 'Hasil', value: 'DIslooTyliaD', strong: true },
        { label: '"Halo Dunia" menjadi', value: 'ainuD olaH' },
      ],
    },
    {
      title: 'Balik Urutan Kata dan Baris',
      description: 'Input kata: "Halo Dunia". Input baris: Senin, Selasa, Rabu (3 baris).',
      rows: [
        { label: 'Balik Urutan Kata', value: 'Dunia Halo', strong: true },
        { label: 'Balik Urutan Baris', value: 'Rabu, Selasa, Senin' },
      ],
    },
  ],
  about: {
    title: 'Cara kerja setiap mode',
    formula: [
      'Balik Karakter: karakter terakhir menjadi karakter pertama',
      'Balik Urutan Kata: kata terakhir menjadi kata pertama, huruf di dalam kata tetap',
      'Balik Urutan Baris: baris terakhir menjadi baris pertama, isi baris tetap',
    ],
    paragraphs: [
      'Balik Karakter memecah teks per karakter utuh, bukan per kode komputer. Karena itu emoji seperti 😀, emoji dengan warna kulit, dan bendera seperti 🇮🇩 tetap utuh setelah dibalik, tidak berubah menjadi kotak atau simbol rusak.',
      'Balik Urutan Kata hanya menukar posisi kata. Spasi dan Enter tetap di tempatnya, jadi teks dua baris tetap dua baris. Tanda baca menempel pada kata di depannya, misalnya "Halo, Dunia!" menjadi "Dunia! Halo,".',
      'Balik Urutan Baris berguna untuk membalik daftar, misalnya riwayat dari yang terlama menjadi yang terbaru. Jika teks dibalik dua kali dengan mode yang sama, hasilnya kembali seperti semula.',
    ],
  },
  faqs: [
    {
      question: 'Apakah emoji rusak jika teks dibalik?',
      answer:
        'Tidak. Emoji tetap utuh. Di browser yang sangat lama, emoji gabungan (misalnya emoji keluarga) mungkin terpecah, tetapi emoji biasa tetap aman.',
    },
    {
      question: 'Bagaimana cara mengecek palindrom?',
      answer:
        'Pilih Balik Karakter. Jika hasilnya sama dengan teks awal, misalnya "katak" atau "malam", teks tersebut adalah palindrom.',
    },
    {
      question: 'Apakah spasi dan baris baru ikut dibalik?',
      answer:
        'Pada Balik Karakter, ya, semua karakter termasuk spasi ikut dibalik. Pada Balik Urutan Kata, spasi dan Enter tetap di posisinya dan hanya kata yang bertukar tempat.',
    },
    {
      question: 'Apakah teks saya disimpan?',
      answer: 'Tidak. Proses dilakukan langsung di browser perangkatmu dan teks tidak dikirim ke mana pun.',
    },
  ],
  related: ['case-converter', 'remove-duplicate-lines', 'line-counter', 'character-counter'],
}
