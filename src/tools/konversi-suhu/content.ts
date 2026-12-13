import type { ToolPageContent } from '@/tools/types'

export const temperatureContent: ToolPageContent = {
  slug: 'konversi-suhu',
  seoTitle: 'Konversi Suhu Online: Celsius, Fahrenheit, Kelvin, Reamur',
  seoDescription:
    'Ubah suhu antara Celsius, Fahrenheit, Kelvin, dan Reamur lengkap dengan rumus langkah demi langkah. Mendukung suhu negatif sampai batas nol mutlak.',
  intro:
    'Masukkan angka suhu, pilih skala asal dan tujuan. Cocok untuk pelajaran fisika, resep oven dalam Fahrenheit, sampai membaca ramalan cuaca luar negeri.',
  howTo: [
    'Isi Nilai suhu. Suhu boleh negatif, misalnya -10, dan boleh desimal, misalnya 36,5.',
    'Pilih Dari satuan, misalnya Celsius (°C), lalu pilih Ke satuan, misalnya Fahrenheit (°F).',
    'Tekan Konversi. Hasil utama tampil besar, diikuti padanannya di skala lain dan rumus yang dipakai.',
    'Tekan Tukar satuan untuk membalik arah, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Air mendidih 100 °C',
      description: 'Titik didih air di permukaan laut dalam empat skala.',
      rows: [
        { label: 'Fahrenheit (100 × 9/5 + 32)', value: '212 °F', strong: true },
        { label: 'Kelvin (100 + 273,15)', value: '373,15 K', strong: true },
        { label: 'Reamur (100 × 4/5)', value: '80 °R', strong: true },
      ],
    },
    {
      title: 'Air membeku 0 °C',
      description: 'Titik beku air dalam empat skala.',
      rows: [
        { label: 'Fahrenheit (0 × 9/5 + 32)', value: '32 °F', strong: true },
        { label: 'Kelvin (0 + 273,15)', value: '273,15 K', strong: true },
        { label: 'Reamur (0 × 4/5)', value: '0 °R', strong: true },
      ],
    },
    {
      title: 'Suhu tubuh 98,6 °F',
      description: 'Termometer buatan luar negeri menunjukkan 98,6 °F. Berapa Celsius?',
      rows: [
        { label: 'Rumus ((98,6 − 32) × 5/9)', value: '98,6 °F' },
        { label: 'Hasil', value: '37 °C', strong: true },
      ],
    },
    {
      title: 'Minus 40 derajat',
      description: 'Satu-satunya suhu yang angkanya sama di Celsius dan Fahrenheit.',
      rows: [
        { label: 'Rumus (-40 × 9/5 + 32)', value: '-40 °C' },
        { label: 'Hasil', value: '-40 °F', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus konversi suhu',
    formula: [
      '°F = (°C × 9/5) + 32   ·   °C = (°F − 32) × 5/9',
      'K = °C + 273,15   ·   °C = K − 273,15',
      '°R = °C × 4/5   ·   °C = °R × 5/4',
    ],
    paragraphs: [
      'Berbeda dengan panjang atau berat, skala suhu tidak dimulai dari nol yang sama, jadi tidak cukup dikali satu angka. Tool ini mengubah suhu ke Celsius dulu, lalu dari Celsius ke skala tujuan.',
      'Suhu boleh negatif, tetapi tidak bisa lebih rendah dari nol mutlak, yaitu suhu terendah yang mungkin secara fisika: -273,15 °C, -459,67 °F, 0 K, atau -218,52 °R. Input di bawah batas ini ditolak.',
      'Kelvin adalah skala ilmiah yang dimulai dari nol mutlak, jadi Kelvin tidak pernah negatif dan tidak memakai tanda derajat. Reamur masih diajarkan di sekolah di Indonesia meski jarang dipakai sehari-hari.',
    ],
    table: {
      caption: 'Patokan suhu di empat skala',
      headers: ['Skala', 'Nol mutlak', 'Air beku', 'Air didih'],
      rows: [
        ['°C', '-273,15', '0', '100'],
        ['°F', '-459,67', '32', '212'],
        ['K', '0', '273,15', '373,15'],
        ['°R', '-218,52', '0', '80'],
      ],
    },
  },
  faqs: [
    {
      question: 'Bagaimana cara mengubah Celsius ke Fahrenheit?',
      answer: 'Kalikan Celsius dengan 9/5 (atau 1,8), lalu tambah 32. Contoh: 30 °C × 1,8 + 32 = 86 °F.',
    },
    {
      question: 'Apa itu nol mutlak?',
      answer:
        'Nol mutlak adalah suhu terendah yang mungkin, yaitu 0 K atau -273,15 °C. Tidak ada suhu yang lebih dingin dari itu, sehingga input di bawahnya ditolak.',
    },
    {
      question: 'Kenapa Kelvin tidak boleh negatif?',
      answer: 'Skala Kelvin dimulai tepat dari nol mutlak. Karena tidak ada yang lebih dingin, nilai Kelvin selalu 0 atau lebih.',
    },
    {
      question: 'Pada suhu berapa Celsius sama dengan Fahrenheit?',
      answer: 'Pada -40 derajat. -40 °C sama dengan -40 °F.',
    },
    {
      question: 'Apa itu skala Reamur?',
      answer:
        'Reamur adalah skala suhu dengan titik beku air 0 °R dan titik didih 80 °R. Rumusnya °R = °C × 4/5, jadi 100 °C = 80 °R.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-kecepatan', 'konversi-volume', 'konversi-berat', 'konversi-panjang'],
}
