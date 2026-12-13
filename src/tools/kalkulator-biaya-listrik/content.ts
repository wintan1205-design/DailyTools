import type { ToolPageContent } from '@/tools/types'

export const electricityContent: ToolPageContent = {
  slug: 'kalkulator-biaya-listrik',
  seoTitle: 'Kalkulator Biaya Listrik Online: Hitung kWh dan Tagihan per Alat',
  seoDescription:
    'Hitung pemakaian kWh dan estimasi biaya listrik harian, bulanan, dan tahunan per perangkat dari daya (watt), lama pemakaian, jumlah unit, dan tarif.',
  intro:
    'Penasaran berapa biaya listrik AC, kulkas, atau lampu di rumah? Masukkan daya perangkat, lama pemakaian per hari, jumlah unit, lalu pilih tarif. Hasilnya estimasi biaya per hari, bulan, dan tahun.',
  howTo: [
    'Isi Daya perangkat dalam watt. Angkanya ada di label belakang perangkat atau di kardus, misalnya 100 W.',
    'Isi Lama pemakaian per hari dalam jam. Boleh desimal, misalnya 1,5 jam.',
    'Isi Jumlah unit jika ada beberapa perangkat yang sama, misalnya 4 lampu.',
    'Pilih tarif referensi atau Input manual. Isi tarif manual sesuai golongan listrik di rumahmu jika berbeda.',
    'Tekan Hitung, lalu Salin hasil atau Bagikan. Tekan Reset untuk menghitung perangkat lain.',
  ],
  examples: [
    {
      title: 'Perangkat 100 watt, 10 jam per hari',
      description: '1 unit dengan tarif Rp1.444,70 per kWh.',
      rows: [
        { label: 'Pemakaian harian (100 × 10 × 1 ÷ 1.000)', value: '1 kWh' },
        { label: 'Pemakaian bulanan (1 × 30)', value: '30 kWh' },
        { label: 'Biaya harian (1 × 1.444,70)', value: 'Rp1.444,70 (≈ Rp1.445)' },
        { label: 'Biaya bulanan (30 × 1.444,70)', value: 'Rp43.341', strong: true },
        { label: 'Biaya tahunan (1 × 365 × 1.444,70)', value: 'Rp527.315,50' },
      ],
    },
    {
      title: 'AC 350 watt, 8 jam per hari',
      description: '1 unit dengan tarif Rp1.699,53 per kWh.',
      rows: [
        { label: 'Pemakaian harian (350 × 8 ÷ 1.000)', value: '2,8 kWh' },
        { label: 'Biaya harian (2,8 × 1.699,53)', value: 'Rp4.758,68' },
        { label: 'Biaya bulanan (84 kWh × 1.699,53)', value: 'Rp142.760,52', strong: true },
      ],
    },
    {
      title: '2 lampu 15 watt, 12 jam per hari',
      description: 'Tarif Rp1.352 per kWh.',
      rows: [
        { label: 'Pemakaian harian (15 × 12 × 2 ÷ 1.000)', value: '0,36 kWh' },
        { label: 'Biaya bulanan (10,8 kWh × 1.352)', value: 'Rp14.601,60', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus biaya listrik',
    formula: [
      'Pemakaian harian (kWh) = Daya (W) × Lama (jam) × Jumlah unit ÷ 1.000',
      'Pemakaian bulanan (kWh) = Pemakaian harian × 30',
      'Biaya harian = Pemakaian harian × Tarif per kWh',
      'Biaya bulanan = Pemakaian bulanan × Tarif per kWh',
      'Biaya tahunan = Pemakaian harian × 365 × Tarif per kWh',
    ],
    paragraphs: [
      'Pilihan cepat Rp1.352 (900 VA rumah tangga mampu), Rp1.444,70 (1.300–2.200 VA), dan Rp1.699,53 (3.500 VA ke atas) adalah tarif referensi rumah tangga PLN yang banyak diberitakan pada tahun 2026, sebelum pajak. Tarif ini mengikuti kebijakan resmi PLN dan pemerintah dan bisa berubah sewaktu-waktu, jadi cek tarif terbaru di aplikasi PLN Mobile atau situs resmi PLN, atau pilih Input manual.',
      'Hasilnya adalah estimasi biaya energi. Tagihan sebenarnya bisa berbeda karena pajak penerangan jalan (PPJ), biaya admin token, dan pemakaian perangkat lain.',
      'Daya di label adalah daya maksimal. Perangkat dengan kompresor seperti kulkas dan AC tidak menyala penuh terus-menerus, jadi biaya nyatanya biasanya lebih kecil dari hasil perhitungan.',
    ],
  },
  faqs: [
    {
      question: 'Di mana saya bisa melihat daya (watt) perangkat?',
      answer: 'Di label atau stiker di belakang/bawah perangkat, di kardus, atau di buku manual. Biasanya tertulis seperti "100 W" atau "Power: 350W".',
    },
    {
      question: 'Apakah tarif pilihan cepat adalah tarif resmi terbaru?',
      answer:
        'Itu tarif referensi yang bisa berubah. Tarif resmi ditetapkan PLN/pemerintah dan dapat disesuaikan sewaktu-waktu. Gunakan Input manual jika tarif di rumahmu berbeda.',
    },
    {
      question: 'Kenapa bulanan dihitung 30 hari?',
      answer: 'Agar mudah dibandingkan antar perangkat. Untuk bulan 31 hari, biayanya sedikit lebih besar (tambah satu kali biaya harian).',
    },
    {
      question: 'Apakah hasilnya sama dengan tagihan PLN?',
      answer:
        'Tidak persis. Ini estimasi untuk satu jenis perangkat, belum termasuk pajak, biaya admin, dan perangkat lain. Jumlahkan hasil beberapa perangkat untuk gambaran total.',
    },
    {
      question: 'Bagaimana jika perangkat menyala 24 jam?',
      answer: 'Isi 24 jam. Lama pemakaian maksimal 24 jam per hari dan boleh desimal, misalnya 0,5 untuk setengah jam.',
    },
  ],
  related: ['kalkulator-konsumsi-bbm', 'kalkulator-kebutuhan-cat', 'kalkulator-persentase', 'kalkulator-tabungan'],
}
