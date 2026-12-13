import type { ToolPageContent } from '@/tools/types'

export const areaContent: ToolPageContent = {
  slug: 'konversi-luas',
  seoTitle: 'Konversi Luas Online: m², Hektare, Are, km², Acre, ft²',
  seoDescription:
    'Ubah satuan luas tanah, lahan, dan bangunan: meter persegi, are, hektare, kilometer persegi, acre, kaki persegi, dan mil persegi. Lengkap dengan tabel.',
  intro:
    'Masukkan angka luas, pilih satuan asal dan tujuan. Berguna untuk membaca luas tanah dalam hektare atau are, luas bangunan dalam m², sampai iklan properti luar negeri dalam acre atau ft².',
  howTo: [
    'Isi Nilai luas yang ingin diubah, misalnya 2 atau 0,5.',
    'Pilih Dari satuan, misalnya Hektare (ha), lalu pilih Ke satuan, misalnya Meter persegi (m²).',
    'Tekan Konversi. Hasil utama tampil besar, diikuti padanannya dalam are, hektare, acre, dan satuan luas lainnya.',
    'Tekan Tukar satuan untuk membalik arah, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Kebun 2 hektare',
      description: 'Luas kebun 2 ha diubah ke meter persegi.',
      rows: [
        { label: 'Rumus (2 × 10.000 ÷ 1)', value: '2 ha' },
        { label: 'Hasil', value: '20.000 m²', strong: true },
      ],
    },
    {
      title: 'Tanah 500 meter persegi',
      description: 'Sebidang tanah 500 m² diubah ke are, satuan yang masih sering dipakai di desa.',
      rows: [
        { label: 'Rumus (500 × 1 ÷ 100)', value: '500 m²' },
        { label: 'Hasil', value: '5 a', strong: true },
      ],
    },
    {
      title: 'Rumah 1.500 kaki persegi',
      description: 'Iklan rumah di luar negeri menulis luas 1.500 ft².',
      rows: [
        { label: 'Rumus (1.500 × 0,09290304 ÷ 1)', value: '1.500 ft²' },
        { label: 'Hasil', value: '139,35456 m²', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan tabel konversi luas',
    formula: ['Hasil = Nilai × Faktor satuan asal ÷ Faktor satuan tujuan', 'Faktor = luas 1 satuan dalam meter persegi'],
    paragraphs: [
      'Satuan lahan yang umum di Indonesia saling berkaitan dengan kelipatan 100: 1 hektare = 100 are = 10.000 m², dan 1 are = 100 m². Jadi 1 km² = 100 hektare.',
      'Satuan luas adalah satuan panjang yang dikuadratkan. Karena 1 m = 100 cm, maka 1 m² = 100 × 100 = 10.000 cm². Begitu juga 1 kaki = 0,3048 m, sehingga 1 ft² = 0,09290304 m².',
      'Beberapa daerah memakai satuan tradisional seperti bata atau tumbak yang ukurannya berbeda-beda per wilayah, sehingga tidak dimasukkan agar tidak keliru.',
    ],
    table: {
      caption: 'Faktor konversi (basis 1 meter persegi)',
      headers: ['Satuan', 'Nilai dalam m²'],
      rows: [
        ['Kilometer persegi (km²)', '1.000.000 m²'],
        ['Hektare (ha)', '10.000 m²'],
        ['Are (a)', '100 m²'],
        ['Meter persegi (m²)', '1 m²'],
        ['Sentimeter persegi (cm²)', '0,0001 m²'],
        ['Mil persegi (mi²)', '2.589.988,110336 m²'],
        ['Acre (ac)', '4.046,8564224 m²'],
        ['Kaki persegi (ft²)', '0,09290304 m²'],
      ],
    },
  },
  faqs: [
    {
      question: '1 hektare berapa meter persegi?',
      answer: '1 hektare sama dengan 10.000 m², atau sama dengan 100 are. Contohnya, lahan 100 m × 100 m luasnya tepat 1 hektare.',
    },
    {
      question: '1 are berapa meter persegi?',
      answer: '1 are sama dengan 100 m². Jadi tanah 500 m² sama dengan 5 are, dan 100 are sama dengan 1 hektare.',
    },
    {
      question: '1 acre berapa hektare?',
      answer: '1 acre sama dengan 4.046,8564224 m², atau sekitar 0,4047 hektare. Jadi 1 hektare kira-kira 2,47 acre.',
    },
    {
      question: 'Kenapa luas negatif ditolak?',
      answer: 'Luas sebuah bidang selalu nol atau lebih, jadi angka negatif ditolak. Batas atasnya 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-panjang', 'konversi-volume', 'konversi-berat', 'konversi-kecepatan'],
}
