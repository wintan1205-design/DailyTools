import type { ToolPageContent } from '@/tools/types'

export const ageContent: ToolPageContent = {
  slug: 'kalkulator-umur',
  seoTitle: 'Kalkulator Umur Online: Hitung Usia Tahun, Bulan, dan Hari',
  seoDescription:
    'Hitung umur tepat dalam tahun, bulan, dan hari, total hari hidup, hari kelahiran, serta hitung mundur ulang tahun berikutnya. Gratis, langsung di HP.',
  intro:
    'Pilih tanggal lahir, lalu tekan Hitung. Kamu langsung tahu usia lengkap, sudah berapa hari hidup, lahir di hari apa, dan berapa hari lagi menuju ulang tahun berikutnya.',
  howTo: [
    'Pilih Tanggal lahir dari kalender.',
    'Hitung sampai tanggal otomatis berisi hari ini. Ubah jika ingin tahu umur pada tanggal tertentu, misalnya saat mendaftar sekolah atau kerja.',
    'Tekan Hitung. Usia lengkap tampil besar, diikuti total bulan, minggu, hari, perkiraan jam, hari kelahiran, dan ulang tahun berikutnya.',
    'Tekan Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk menghitung umur orang lain.',
  ],
  examples: [
    {
      title: 'Lahir 17 Agustus 2000, dihitung 17 Agustus 2026',
      description: 'Tanggal acuan tepat di hari ulang tahun ke-26.',
      rows: [
        { label: 'Usia lengkap', value: '26 tahun, 0 bulan, 0 hari', strong: true },
        { label: 'Hari kelahiran', value: 'Kamis' },
        { label: 'Total bulan', value: '312 bulan' },
        { label: 'Total hari', value: '9.496 hari' },
        { label: 'Total minggu', value: '1.356 minggu 4 hari' },
        { label: 'Perkiraan total jam (9.496 × 24)', value: '± 227.904 jam' },
        { label: 'Ulang tahun berikutnya', value: 'Hari ini (ke-26)' },
      ],
    },
    {
      title: 'Lahir 29 Februari 2004 (tahun kabisat)',
      description: 'Dihitung pada 1 Februari 2027. Tahun 2027 bukan kabisat, jadi ulang tahunnya dihitung 28 Februari.',
      rows: [
        { label: 'Usia lengkap', value: '22 tahun, 11 bulan, 3 hari', strong: true },
        { label: 'Hari kelahiran', value: 'Minggu' },
        { label: 'Ulang tahun ke-23', value: 'Minggu, 28 Februari 2027' },
        { label: 'Hitung mundur', value: '27 hari lagi' },
      ],
    },
  ],
  about: {
    title: 'Cara menghitung umur',
    formula: [
      'Tahun = jumlah ulang tahun yang sudah dilewati',
      'Bulan = bulan penuh setelah ulang tahun terakhir',
      'Hari = sisa hari setelah bulan penuh terakhir',
      'Total hari = tanggal acuan − tanggal lahir',
      'Total jam ≈ Total hari × 24',
    ],
    paragraphs: [
      'Umur dihitung seperti cara kita biasa menghitung: tahun bertambah setiap kali melewati tanggal ulang tahun, lalu bulan penuh, lalu sisa hari. Panjang bulan (28, 29, 30, atau 31 hari) dan tahun kabisat sudah diperhitungkan.',
      'Untuk yang lahir 29 Februari, di tahun yang bukan kabisat ulang tahunnya dianggap jatuh pada 28 Februari. Aturan ini dipakai untuk usia maupun hitung mundur ulang tahun, jadi hasilnya selalu konsisten.',
      'Total jam adalah perkiraan dari total hari × 24, karena jam lahir tidak dimasukkan. Semua perhitungan dilakukan di perangkatmu dan tanggal lahir tidak dikirim ke mana pun.',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana jika saya lahir 29 Februari?',
      answer:
        'Di tahun kabisat ulang tahunmu tetap 29 Februari. Di tahun biasa, kalkulator ini menghitungnya pada 28 Februari, sehingga usiamu bertambah di tanggal itu.',
    },
    {
      question: 'Bisakah menghitung umur pada tanggal tertentu, bukan hari ini?',
      answer:
        'Bisa. Ubah kolom Hitung sampai tanggal, misalnya ke batas usia pendaftaran sekolah, CPNS, atau lomba, untuk melihat umurmu pada tanggal tersebut.',
    },
    {
      question: 'Kenapa tanggal lahir di masa depan ditolak?',
      answer: 'Karena umur hanya bisa dihitung jika tanggal lahir sama dengan atau sebelum tanggal acuan. Periksa kembali tahun yang dipilih.',
    },
    {
      question: 'Apakah total jam sudah tepat?',
      answer:
        'Total jam adalah perkiraan (total hari × 24) karena jam kelahiran tidak dimasukkan. Selisihnya paling banyak kurang dari 24 jam.',
    },
    {
      question: 'Apakah tanggal lahir saya disimpan?',
      answer: 'Tidak. Perhitungan berjalan langsung di browser perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['date-calculator', 'countdown', 'world-clock', 'kalkulator-tabungan'],
}
