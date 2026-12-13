import type { ToolPageContent } from '@/tools/types'

export const gpaContent: ToolPageContent = {
  slug: 'kalkulator-ipk',
  seoTitle: 'Kalkulator IPK Online: Hitung Indeks Prestasi Kumulatif Skala 4,00',
  seoDescription:
    'Hitung IPK dari IPS dan SKS tiap semester, atau gabungkan IPK lama dengan semester baru. Lengkap dengan total SKS, bobot mutu, dan predikat kelulusan.',
  intro:
    'Hitung Indeks Prestasi Kumulatif (IPK) skala 4,00 dari daftar IPS dan SKS tiap semester, atau perbarui IPK lama dengan hasil semester terbaru. Hasilnya dilengkapi total SKS, total bobot mutu, dan predikat kelulusan sebagai referensi.',
  howTo: [
    'Pilih cara menghitung. Daftar Semester jika kamu punya IPS tiap semester, Gabung IPK Lama jika kamu hanya tahu IPK terakhir dan total SKS-nya.',
    'Untuk Daftar Semester, isi SKS dan IPS tiap semester. Tekan Tambah Semester untuk baris baru (maksimal 14), atau ikon tempat sampah untuk menghapus baris.',
    'Untuk Gabung IPK Lama, isi IPK dan total SKS sampai semester lalu, lalu IPS dan SKS semester baru.',
    'Tekan Hitung. IPK akhir tampil besar, diikuti total SKS, total bobot mutu, dan predikat umum.',
    'Tekan Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai dari awal.',
  ],
  examples: [
    {
      title: 'Dua semester',
      description: 'Semester 1: 20 SKS dengan IPS 3,50. Semester 2: 22 SKS dengan IPS 3,80.',
      rows: [
        { label: 'Mutu semester 1 (3,50 × 20)', value: '70,00' },
        { label: 'Mutu semester 2 (3,80 × 22)', value: '83,60' },
        { label: 'Total SKS (20 + 22)', value: '42' },
        { label: 'Total bobot mutu', value: '153,60' },
        { label: 'IPK (153,60 ÷ 42)', value: '3,66', strong: true },
      ],
    },
    {
      title: 'Gabung IPK lama dengan semester baru',
      description: 'IPK sampai semester lalu 3,40 dengan total 84 SKS. Semester baru IPS 3,80 dengan 21 SKS.',
      rows: [
        { label: 'Mutu lama (3,40 × 84)', value: '285,60' },
        { label: 'Mutu baru (3,80 × 21)', value: '79,80' },
        { label: 'Total SKS (84 + 21)', value: '105' },
        { label: 'IPK baru (365,40 ÷ 105)', value: '3,48', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung IPK',
    formula: [
      'Total Mutu = Σ (IPS tiap semester × SKS semester itu)',
      'Total SKS = Σ SKS tiap semester',
      'IPK = Total Mutu ÷ Total SKS',
      'Gabung: IPK = (IPK lama × SKS lama + IPS baru × SKS baru) ÷ (SKS lama + SKS baru)',
    ],
    paragraphs: [
      'IPK adalah rata-rata berbobot, bukan rata-rata biasa. Semester dengan SKS lebih banyak berpengaruh lebih besar. Karena itu IPK dari IPS 3,50 dan 3,80 tidak selalu 3,65, tergantung jumlah SKS masing-masing semester.',
      'IPS yang dimasukkan di sini sudah merupakan hasil dari nilai huruf dan bobot yang dipakai kampusmu. Jika kamu ingin menghitung IPS dari nilai tiap mata kuliah, gunakan Kalkulator IPS terlebih dahulu.',
      'Hasil IPK dibulatkan ke 2 angka di belakang koma. Beberapa kampus memakai aturan pembulatan atau pemotongan yang berbeda, sehingga angka di sistem akademik bisa selisih 0,01.',
      'Predikat kelulusan yang tampil (misalnya Dengan Pujian / Cum Laude untuk IPK 3,51–4,00) adalah referensi umum. Setiap perguruan tinggi bisa memiliki syarat sendiri, misalnya batas masa studi atau tidak pernah mengulang mata kuliah.',
    ],
  },
  faqs: [
    {
      question: 'Apa bedanya IPK dan IPS?',
      answer:
        'IPS (Indeks Prestasi Semester) adalah nilai rata-rata satu semester. IPK (Indeks Prestasi Kumulatif) adalah gabungan semua semester yang sudah ditempuh, dihitung berbobot sesuai SKS.',
    },
    {
      question: 'Kenapa IPK saya tidak sama dengan rata-rata IPS biasa?',
      answer:
        'Karena IPK dihitung berbobot SKS. Semester dengan 24 SKS lebih berpengaruh daripada semester dengan 18 SKS. Rata-rata biasa hanya sama jika SKS tiap semester sama.',
    },
    {
      question: 'Kapan memakai mode Gabung IPK Lama?',
      answer:
        'Saat kamu hanya tahu IPK terakhir dan total SKS dari transkrip, lalu ingin tahu IPK baru setelah IPS semester ini keluar. Hasilnya sama dengan menghitung semua semester satu per satu.',
    },
    {
      question: 'Apakah predikat cum laude pasti berlaku di kampus saya?',
      answer:
        'Belum tentu. Rentang 3,51–4,00 adalah acuan yang umum dipakai, tetapi kampus bisa menambah syarat lain seperti masa studi maksimal atau tidak ada nilai D. Selalu cek pedoman akademik kampusmu.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-ips', 'kalkulator-konversi-nilai', 'kalkulator-nilai-akhir', 'kalkulator-rata-rata'],
}
