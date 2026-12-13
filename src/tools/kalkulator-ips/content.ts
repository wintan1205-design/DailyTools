import type { ToolPageContent } from '@/tools/types'

export const semesterGpaContent: ToolPageContent = {
  slug: 'kalkulator-ips',
  seoTitle: 'Kalkulator IPS: Hitung Indeks Prestasi Semester dari Nilai dan SKS',
  seoDescription:
    'Hitung IPS satu semester dari SKS dan nilai huruf tiap mata kuliah (A, A-, B+, sampai E) atau bobot manual. Lengkap dengan total SKS dan bobot mutu.',
  intro:
    'Hitung Indeks Prestasi Semester (IPS) dari daftar mata kuliah, jumlah SKS, dan nilai huruf yang kamu dapat. Bobot nilai bisa dipilih dari skala umum atau diisi manual sesuai aturan kampusmu.',
  howTo: [
    'Isi SKS dan pilih nilai huruf untuk tiap mata kuliah. Nama mata kuliah boleh dikosongkan.',
    'Jika kampusmu memakai bobot yang berbeda dari daftar, pilih Bobot manual lalu isi bobotnya (0,00–4,00).',
    'Tekan Tambah Mata Kuliah untuk baris baru (maksimal 20), atau ikon tempat sampah untuk menghapus baris.',
    'Tekan Hitung. IPS tampil besar, diikuti total SKS, total bobot mutu, dan jumlah mata kuliah.',
    'Tekan Salin hasil untuk menyalin rincian per mata kuliah, atau Reset untuk mulai dari awal.',
  ],
  examples: [
    {
      title: 'Tiga mata kuliah',
      description: 'MK 1: 3 SKS nilai A (4,00). MK 2: 3 SKS nilai B+ (3,50). MK 3: 2 SKS nilai B (3,00).',
      rows: [
        { label: 'Mutu MK 1 (3 × 4,00)', value: '12,00' },
        { label: 'Mutu MK 2 (3 × 3,50)', value: '10,50' },
        { label: 'Mutu MK 3 (2 × 3,00)', value: '6,00' },
        { label: 'Total SKS / total mutu', value: '8 / 28,50' },
        { label: 'IPS (28,50 ÷ 8)', value: '3,56', strong: true },
      ],
    },
    {
      title: 'Dengan bobot manual',
      description: 'MK 1: 4 SKS nilai A- (3,75). MK 2: 2 SKS dengan bobot manual 3,25 dari kampus.',
      rows: [
        { label: 'Mutu MK 1 (4 × 3,75)', value: '15,00' },
        { label: 'Mutu MK 2 (2 × 3,25)', value: '6,50' },
        { label: 'Total SKS / total mutu', value: '6 / 21,50' },
        { label: 'IPS (21,50 ÷ 6)', value: '3,58', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan skala bobot IPS',
    formula: [
      'Mutu mata kuliah = SKS × Bobot nilai',
      'Total Mutu = Σ Mutu semua mata kuliah',
      'IPS = Total Mutu ÷ Total SKS',
    ],
    paragraphs: [
      'Bobot huruf yang disediakan mengikuti skala yang umum dipakai: A = 4,00; A- = 3,75; B+ = 3,50; B = 3,00; B- = 2,75; C+ = 2,50; C = 2,00; D = 1,00; E = 0,00.',
      'Skala ini hanya referensi umum. Ada kampus yang tidak memakai nilai plus/minus, atau memakai bobot lain seperti AB = 3,50 dan BC = 2,50. Untuk kasus seperti itu, pilih Bobot manual dan isi sesuai pedoman akademik kampusmu.',
      'Mata kuliah dengan SKS lebih besar berpengaruh lebih besar pada IPS. Nilai A di mata kuliah 4 SKS menaikkan IPS lebih banyak daripada nilai A di mata kuliah 2 SKS.',
      'IPS dibulatkan ke 2 angka di belakang koma. Untuk menggabungkan IPS beberapa semester menjadi IPK, gunakan Kalkulator IPK.',
    ],
  },
  faqs: [
    {
      question: 'Apa itu bobot mutu?',
      answer:
        'Bobot mutu adalah hasil kali SKS dengan bobot nilai huruf. Contohnya mata kuliah 3 SKS dengan nilai A (4,00) memberi bobot mutu 12,00. IPS adalah total bobot mutu dibagi total SKS.',
    },
    {
      question: 'Kampus saya tidak memakai nilai A- atau B+. Bagaimana?',
      answer:
        'Cukup pilih huruf yang dipakai kampusmu saja (misalnya A, B, C, D, E). Jika bobotnya berbeda dari daftar, pilih Bobot manual dan isi angkanya.',
    },
    {
      question: 'Apakah mata kuliah dengan nilai E ikut dihitung?',
      answer:
        'Di kalkulator ini ya, nilai E (0,00) tetap dihitung SKS-nya sehingga menurunkan IPS. Aturan kampus bisa berbeda, misalnya mata kuliah yang diulang hanya memakai nilai terbaik.',
    },
    {
      question: 'Berapa maksimal mata kuliah dan SKS?',
      answer: 'Maksimal 20 mata kuliah per perhitungan, dan setiap mata kuliah 1 sampai 12 SKS (bilangan bulat).',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-ipk', 'kalkulator-konversi-nilai', 'kalkulator-nilai-akhir', 'kalkulator-persentase-nilai'],
}
