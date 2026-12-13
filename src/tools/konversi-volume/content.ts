import type { ToolPageContent } from '@/tools/types'

export const volumeContent: ToolPageContent = {
  slug: 'konversi-volume',
  seoTitle: 'Konversi Volume Online: Liter, mL, m³, cc, Galon, Sendok',
  seoDescription:
    'Ubah satuan volume cairan dan takaran dapur: meter kubik, liter, mililiter, cc, galon AS dan Inggris, gelas, sendok makan, dan sendok teh.',
  intro:
    'Masukkan angka volume, pilih satuan asal dan tujuan. Berguna untuk takaran resep, isi botol dan galon, kapasitas mesin dalam cc, sampai volume air dalam meter kubik.',
  howTo: [
    'Isi Nilai volume yang ingin diubah, misalnya 2,5.',
    'Pilih Dari satuan, misalnya Liter (L), lalu pilih Ke satuan, misalnya Mililiter (mL).',
    'Tekan Konversi. Hasil utama tampil besar, diikuti padanannya dalam m³, galon, gelas, dan sendok makan.',
    'Tekan Tukar satuan untuk membalik arah, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Minyak 2,5 liter',
      description: 'Satu jeriken minyak goreng 2,5 L diubah ke mililiter.',
      rows: [
        { label: 'Rumus (2,5 × 1 ÷ 0,001)', value: '2,5 L' },
        { label: 'Hasil', value: '2.500 mL', strong: true },
      ],
    },
    {
      title: 'Pemakaian air 1 meter kubik',
      description: 'Tagihan air sering dihitung per m³. Berapa liter 1 m³ air?',
      rows: [
        { label: 'Rumus (1 × 1.000 ÷ 1)', value: '1 m³' },
        { label: 'Hasil', value: '1.000 L', strong: true },
      ],
    },
    {
      title: 'Takaran 3 sendok makan',
      description: 'Resep meminta 3 sdm kecap. Berapa mililiter jika memakai gelas ukur?',
      rows: [
        { label: 'Rumus (3 × 0,015 ÷ 0,001)', value: '3 sdm' },
        { label: 'Hasil', value: '45 mL', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan tabel konversi volume',
    formula: ['Hasil = Nilai × Faktor satuan asal ÷ Faktor satuan tujuan', 'Faktor = volume 1 satuan dalam liter'],
    paragraphs: [
      '1 mL sama dengan 1 cm³ atau 1 cc, jadi mesin motor 150 cc berisi 150 mL. 1 liter sama dengan 1.000 mL, dan 1 meter kubik sama dengan 1.000 liter.',
      'Galon AS (3,785411784 L) dan galon Inggris (4,54609 L) berbeda ukurannya. Galon air minum isi ulang di Indonesia biasanya berisi 19 liter, jadi tidak sama dengan satuan galon di sini.',
      'Takaran dapur memakai ukuran standar metrik: 1 gelas (cup) = 250 mL, 1 sendok makan = 15 mL, dan 1 sendok teh = 5 mL. Sendok makan di rumah bisa sedikit berbeda, jadi hasilnya perkiraan.',
    ],
    table: {
      caption: 'Faktor konversi (basis 1 liter)',
      headers: ['Satuan', 'Nilai dalam liter'],
      rows: [
        ['Meter kubik (m³)', '1.000 L'],
        ['Liter (L)', '1 L'],
        ['Mililiter (mL)', '0,001 L'],
        ['Sentimeter kubik / cc (cm³)', '0,001 L'],
        ['Galon AS (gal US)', '3,785411784 L'],
        ['Galon Inggris (gal UK)', '4,54609 L'],
        ['Gelas / cup (250 mL)', '0,25 L'],
        ['Sendok makan (sdm, 15 mL)', '0,015 L'],
        ['Sendok teh (sdt, 5 mL)', '0,005 L'],
      ],
    },
  },
  faqs: [
    {
      question: '1 liter berapa mL?',
      answer: '1 liter sama dengan 1.000 mL. Jadi botol 600 mL berisi 0,6 liter, dan 2,5 liter sama dengan 2.500 mL.',
    },
    {
      question: 'Apakah 1 mL sama dengan 1 cc?',
      answer: 'Ya. 1 mL = 1 cm³ = 1 cc. Satuan cc sering dipakai untuk kapasitas mesin dan dosis suntikan.',
    },
    {
      question: '1 sendok makan berapa mL?',
      answer:
        'Ukuran standar 1 sendok makan (sdm) adalah 15 mL, dan 1 sendok teh (sdt) adalah 5 mL. Jadi 1 sdm = 3 sdt.',
    },
    {
      question: 'Apa beda galon AS dan galon Inggris?',
      answer:
        '1 galon AS = 3,785411784 liter, sedangkan 1 galon Inggris (imperial) = 4,54609 liter. Resep atau spesifikasi dari Amerika biasanya memakai galon AS.',
    },
    {
      question: 'Kenapa volume negatif ditolak?',
      answer: 'Volume atau isi suatu wadah selalu nol atau lebih, jadi angka negatif ditolak. Batas atasnya 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-berat', 'konversi-luas', 'konversi-panjang', 'kalkulator-perbandingan-harga'],
}
