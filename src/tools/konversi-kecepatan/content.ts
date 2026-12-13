import type { ToolPageContent } from '@/tools/types'

export const speedContent: ToolPageContent = {
  slug: 'konversi-kecepatan',
  seoTitle: 'Konversi Kecepatan Online: km/jam, m/s, mph, Knot, ft/s',
  seoDescription:
    'Ubah satuan kecepatan kendaraan, angin, kapal, dan pesawat: kilometer per jam, meter per detik, mil per jam (mph), knot, dan kaki per detik.',
  intro:
    'Masukkan angka kecepatan, pilih satuan asal dan tujuan. Berguna untuk membaca speedometer mph, laporan kecepatan angin, kecepatan kapal dalam knot, sampai soal fisika dalam m/s.',
  howTo: [
    'Isi Nilai kecepatan yang ingin diubah, misalnya 72.',
    'Pilih Dari satuan, misalnya Kilometer per jam (km/jam), lalu pilih Ke satuan, misalnya Meter per detik (m/s).',
    'Tekan Konversi. Hasil utama tampil besar, diikuti padanannya dalam mph, knot, dan ft/s.',
    'Tekan Tukar satuan untuk membalik arah, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Mobil 72 km/jam',
      description: 'Soal fisika: mobil melaju 72 km/jam. Berapa meter per detik?',
      rows: [
        { label: 'Rumus (72 × 1.000 ÷ 3.600)', value: '72 km/jam' },
        { label: 'Hasil', value: '20 m/s', strong: true },
      ],
    },
    {
      title: 'Kapal 10 knot',
      description: 'Kapal penyeberangan berlayar dengan kecepatan 10 knot.',
      rows: [
        { label: 'Rumus (10 × 1,852)', value: '10 kn' },
        { label: 'Hasil', value: '18,52 km/jam', strong: true },
      ],
    },
    {
      title: 'Batas 60 mph',
      description: 'Rambu jalan di luar negeri menunjukkan batas 60 mil per jam.',
      rows: [
        { label: 'Rumus (60 × 0,44704 × 3,6)', value: '60 mph' },
        { label: 'Hasil', value: '96,56064 km/jam', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan tabel konversi kecepatan',
    formula: [
      'Hasil = Nilai × Faktor satuan asal ÷ Faktor satuan tujuan',
      'Faktor = kecepatan 1 satuan dalam meter per detik',
      'km/jam → m/s: bagi 3,6   ·   m/s → km/jam: kali 3,6',
    ],
    paragraphs: [
      '1 km/jam berarti 1.000 meter ditempuh dalam 3.600 detik, sehingga 1 km/jam = 1 ÷ 3,6 m/s. Itulah sebabnya 72 km/jam sama dengan 20 m/s.',
      '1 knot sama dengan 1 mil laut per jam. Satu mil laut adalah 1.852 meter, jadi 1 knot = 1,852 km/jam. Knot dipakai di pelayaran, penerbangan, dan laporan kecepatan angin.',
      'Mil per jam (mph) memakai mil darat internasional (1.609,344 m), sehingga 1 mph = 0,44704 m/s persis atau sekitar 1,609 km/jam.',
    ],
    table: {
      caption: 'Faktor konversi (basis 1 meter per detik)',
      headers: ['Satuan', 'Nilai dalam m/s'],
      rows: [
        ['Meter per detik (m/s)', '1 m/s'],
        ['Kilometer per jam (km/jam)', '1 ÷ 3,6 ≈ 0,27777778 m/s'],
        ['Mil per jam (mph)', '0,44704 m/s'],
        ['Knot (kn)', '1.852 ÷ 3.600 ≈ 0,51444444 m/s'],
        ['Kaki per detik (ft/s)', '0,3048 m/s'],
      ],
    },
  },
  faqs: [
    {
      question: 'Bagaimana cara cepat mengubah km/jam ke m/s?',
      answer: 'Bagi angkanya dengan 3,6. Contoh: 72 km/jam ÷ 3,6 = 20 m/s. Sebaliknya, untuk m/s ke km/jam, kalikan dengan 3,6.',
    },
    {
      question: '1 knot berapa km/jam?',
      answer:
        '1 knot = 1 mil laut per jam = 1,852 km/jam. Jadi kapal yang melaju 20 knot bergerak sekitar 37 km/jam.',
    },
    {
      question: '1 mph berapa km/jam?',
      answer: '1 mph sekitar 1,609 km/jam (tepatnya 1,609344). Jadi 60 mph kira-kira 96,6 km/jam.',
    },
    {
      question: 'Kenapa kecepatan negatif ditolak?',
      answer:
        'Tool ini mengubah besar kecepatan (laju), yang selalu nol atau lebih. Arah gerak tidak ikut dihitung. Batas atasnya 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-panjang', 'konversi-suhu', 'konversi-luas', 'konversi-volume'],
}
