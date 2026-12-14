import type { ToolPageContent } from '@/tools/types'

export const dateCalculatorContent: ToolPageContent = {
  slug: 'date-calculator',
  seoTitle: 'Kalkulator Tanggal Online: Hitung Selisih Hari dan Tambah Tanggal',
  seoDescription:
    'Hitung jumlah hari antara dua tanggal, minggu, dan perkiraan hari kerja, atau cari tanggal setelah ditambah/dikurangi hari, minggu, bulan, atau tahun.',
  intro:
    'Butuh tahu berapa hari lagi menuju tenggat, berapa lama masa kontrak, atau tanggal berapa 90 hari dari sekarang? Pilih mode Selisih Tanggal atau Tambah / Kurangi, lalu tekan Hitung.',
  howTo: [
    'Pilih mode. Selisih Tanggal untuk jarak antara dua tanggal, Tambah / Kurangi untuk mencari tanggal baru.',
    'Mode Selisih: pilih Tanggal mulai dan Tanggal akhir. Jika tertukar, selisihnya tetap dihitung.',
    'Mode Tambah / Kurangi: Tanggal awal otomatis hari ini. Pilih Tambah atau Kurangi, isi Jumlah (1–10.000), lalu pilih satuan Hari, Minggu, Bulan, atau Tahun.',
    'Tekan Hitung, lalu Salin hasil atau Bagikan jika perlu. Tekan Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: '1 Januari 2026 sampai 31 Januari 2026',
      description: 'Mode Selisih Tanggal untuk satu bulan Januari.',
      rows: [
        { label: 'Total hari', value: '30 hari', strong: true },
        { label: 'Dalam minggu', value: '4 minggu 2 hari' },
        { label: 'Jika tanggal akhir ikut dihitung', value: '31 hari' },
        { label: 'Perkiraan hari kerja (Senin–Jumat)', value: '22 hari' },
      ],
    },
    {
      title: 'Lintas tahun kabisat: 1 Februari 2024 sampai 1 Maret 2024',
      description: 'Tahun 2024 kabisat, jadi Februari berisi 29 hari.',
      rows: [
        { label: 'Total hari', value: '29 hari', strong: true },
        { label: 'Selisih kalender', value: '0 tahun, 1 bulan, 0 hari' },
      ],
    },
    {
      title: 'Senin, 14 Desember 2026 + 100 hari',
      description: 'Mode Tambah / Kurangi, misalnya untuk menghitung masa percobaan 100 hari.',
      rows: [{ label: 'Tanggal hasil', value: 'Rabu, 24 Maret 2027', strong: true }],
    },
    {
      title: '31 Januari 2026 + 1 bulan',
      description: 'Februari 2026 tidak punya tanggal 31, jadi dipakai tanggal terakhirnya.',
      rows: [{ label: 'Tanggal hasil', value: 'Sabtu, 28 Februari 2026', strong: true }],
    },
  ],
  about: {
    title: 'Cara kerja kalkulator tanggal',
    formula: [
      'Total hari = tanggal akhir − tanggal mulai',
      'Minggu = Total hari ÷ 7 (sisa = hari)',
      'Hari kerja = jumlah Senin–Jumat dari tanggal mulai sampai tanggal akhir',
      'Tanggal hasil = tanggal awal ± jumlah × satuan (1 minggu = 7 hari)',
    ],
    paragraphs: [
      'Total hari tidak menghitung tanggal akhir, sama seperti saat menghitung "berapa hari lagi". Jika kamu ingin kedua tanggal ikut dihitung (misalnya lama menginap atau cuti), lihat baris "Jika tanggal akhir ikut dihitung".',
      'Perkiraan hari kerja menghitung Senin sampai Jumat termasuk tanggal mulai dan akhir. Hari libur nasional dan cuti bersama belum dikurangi karena jadwalnya berubah setiap tahun, jadi kurangi sendiri sesuai kalender resmi.',
      'Saat menambah bulan atau tahun, tanggalnya dipertahankan. Jika tanggal itu tidak ada di bulan tujuan (misalnya 31 Januari + 1 bulan), dipakai tanggal terakhir bulan tersebut.',
    ],
  },
  faqs: [
    {
      question: 'Apakah tanggal akhir ikut dihitung?',
      answer:
        'Pada Total hari tidak, misalnya 1 sampai 31 Januari = 30 hari. Hasil juga menampilkan versi yang menghitung kedua tanggal (31 hari) dan hari kerja yang menghitung kedua tanggal.',
    },
    {
      question: 'Apakah hari libur nasional sudah dikurangi?',
      answer:
        'Belum. Hari kerja hanya menghitung Senin–Jumat. Kurangi sendiri tanggal merah dan cuti bersama sesuai SKB yang berlaku tahun itu.',
    },
    {
      question: 'Bagaimana jika tanggal akhir lebih awal dari tanggal mulai?',
      answer: 'Kalkulator otomatis membalik urutannya dan menampilkan selisih absolut (tanpa minus), disertai keterangan bahwa urutannya dibalik.',
    },
    {
      question: 'Apakah tahun kabisat diperhitungkan?',
      answer: 'Ya. Februari berisi 29 hari pada tahun kabisat seperti 2024 dan 2028, dan 28 hari pada tahun biasa.',
    },
    {
      question: 'Berapa jumlah maksimal yang bisa ditambahkan?',
      answer: 'Antara 1 sampai 10.000 untuk satuan apa pun, selama tanggal hasilnya masih di antara tahun 1000 dan 9999.',
    },
  ],
  related: ['kalkulator-umur', 'countdown', 'world-clock', 'kalkulator-cicilan'],
}
