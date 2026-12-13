import type { ToolPageContent } from '@/tools/types'

export const weightContent: ToolPageContent = {
  slug: 'konversi-berat',
  seoTitle: 'Konversi Berat Online: kg, Gram, Ons, Kuintal, Ton, Pound',
  seoDescription:
    'Ubah satuan berat seperti ton, kuintal, kilogram, ons, gram, miligram, pound, dan ounce. Dilengkapi beda ons Indonesia dan ounce (oz) internasional.',
  intro:
    'Masukkan angka berat, pilih satuan asal dan tujuan. Cocok untuk resep, timbangan belanja, hasil panen dalam kuintal, sampai label produk impor dalam pound atau ounce.',
  howTo: [
    'Isi Nilai berat yang ingin diubah, misalnya 2,5.',
    'Pilih Dari satuan, misalnya Kilogram (kg), lalu pilih Ke satuan, misalnya Gram (g).',
    'Tekan Konversi. Hasil utama tampil besar, lengkap dengan padanan dalam ton, ons, pound, dan satuan populer lainnya.',
    'Tekan Tukar satuan untuk membalik arah, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Tepung 2,5 kilogram',
      description: 'Resep kue membutuhkan tepung 2,5 kg. Berapa gram jika timbangan dapur memakai gram?',
      rows: [
        { label: 'Rumus (2,5 × 1 ÷ 0,001)', value: '2,5 kg' },
        { label: 'Hasil', value: '2.500 g', strong: true },
      ],
    },
    {
      title: 'Daging 5 ons',
      description: 'Membeli daging 5 ons di pasar. Ons di sini adalah ons Indonesia (100 gram).',
      rows: [
        { label: 'Rumus (5 × 0,1 ÷ 0,001)', value: '5 ons' },
        { label: 'Hasil', value: '500 g', strong: true },
      ],
    },
    {
      title: 'Hasil panen 12 kuintal',
      description: 'Petani memanen gabah 12 kuintal dan ingin tahu beratnya dalam ton.',
      rows: [
        { label: 'Rumus (12 × 100 ÷ 1.000)', value: '12 kw' },
        { label: 'Hasil', value: '1,2 t', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan tabel konversi berat',
    formula: ['Hasil = Nilai × Faktor satuan asal ÷ Faktor satuan tujuan', 'Faktor = berat 1 satuan dalam kilogram'],
    paragraphs: [
      'Ons Indonesia dan ounce internasional (oz) adalah dua satuan yang berbeda. Ons Indonesia sama dengan 100 gram atau 1 hektogram, sedangkan 1 ounce internasional hanya sekitar 28,35 gram. Resep dari luar negeri yang menulis "oz" memakai ounce, bukan ons Indonesia.',
      'Kuintal adalah satuan yang umum dipakai untuk hasil panen di Indonesia: 1 kuintal = 100 kg, dan 10 kuintal = 1 ton.',
      'Pound memakai definisi internasional resmi: 1 lb = 0,45359237 kg persis, dan 1 lb = 16 oz.',
    ],
    table: {
      caption: 'Faktor konversi (basis 1 kilogram)',
      headers: ['Satuan', 'Nilai dalam kilogram'],
      rows: [
        ['Ton (t)', '1.000 kg'],
        ['Kuintal (kw)', '100 kg'],
        ['Kilogram (kg)', '1 kg'],
        ['Ons Indonesia / Hektogram (ons)', '0,1 kg (100 g)'],
        ['Gram (g)', '0,001 kg'],
        ['Miligram (mg)', '0,000001 kg'],
        ['Pon / Pound (lb)', '0,45359237 kg'],
        ['Ounce internasional (oz)', '0,028349523125 kg'],
      ],
    },
  },
  faqs: [
    {
      question: 'Apa beda ons Indonesia dan ounce (oz)?',
      answer:
        'Ons Indonesia = 100 gram (1 hektogram). Ounce internasional (oz) = sekitar 28,35 gram. Jadi 1 ons Indonesia kira-kira 3,5 oz. Saat membaca resep atau timbangan impor bertuliskan oz, pilih Ounce internasional, bukan Ons Indonesia.',
    },
    {
      question: '1 kg berapa ons?',
      answer: '1 kg sama dengan 10 ons Indonesia, karena 1 ons = 100 gram dan 1 kg = 1.000 gram.',
    },
    {
      question: '1 kuintal berapa kg?',
      answer: '1 kuintal sama dengan 100 kg. Jadi 1 ton = 10 kuintal = 1.000 kg.',
    },
    {
      question: '1 pound berapa kg?',
      answer: '1 pound (lb) sama dengan 0,45359237 kg, atau sekitar 453,6 gram. Sebaliknya, 1 kg kira-kira 2,2046 lb.',
    },
    {
      question: 'Kenapa berat negatif ditolak?',
      answer: 'Berat atau massa benda selalu nol atau lebih, jadi angka negatif ditolak. Batas atasnya 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-volume', 'konversi-panjang', 'kalkulator-perbandingan-harga', 'konversi-suhu'],
}
