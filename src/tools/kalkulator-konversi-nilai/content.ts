import type { ToolPageContent } from '@/tools/types'

export const gradeConversionContent: ToolPageContent = {
  slug: 'kalkulator-konversi-nilai',
  seoTitle: 'Kalkulator Konversi Nilai: Ubah Nilai Angka ke Huruf dan Bobot IPK',
  seoDescription:
    'Konversi nilai angka 0–100 ke nilai huruf (A, A-, B+, sampai E), bobot skala 4,00, dan predikat. Pilih skala plus/minus atau skala umum 5 tingkat.',
  intro:
    'Ubah nilai angka (0–100) menjadi nilai huruf, bobot skala 4,00, dan predikat. Pilih skala kampus dengan plus/minus atau skala umum 5 tingkat, lalu lihat tabel batas tiap huruf secara lengkap.',
  howTo: [
    'Isi nilai angka antara 0 dan 100. Boleh desimal sampai 2 angka di belakang koma, misalnya 84,99.',
    'Pilih skala konversi: Plus/Minus (A, A-, B+, B, B-, C+, C, D, E) atau Umum 5 Tingkat (A, B, C, D, E).',
    'Tekan Hitung. Nilai huruf tampil besar, diikuti bobot, predikat, status, dan rentang nilainya.',
    'Lihat tabel di bawah hasil untuk mengetahui batas setiap huruf. Huruf milikmu ditandai.',
    'Tekan Salin hasil atau Bagikan, atau Reset untuk mengonversi nilai lain.',
  ],
  examples: [
    {
      title: 'Nilai 82 dengan skala Plus/Minus',
      description: 'Nilai 82 berada di rentang 80,00–84,99.',
      rows: [
        { label: 'Nilai huruf', value: 'A-', strong: true },
        { label: 'Bobot', value: '3,75' },
        { label: 'Predikat', value: 'Sangat Baik' },
      ],
    },
    {
      title: 'Nilai batas 84,99 vs 85,00',
      description: 'Dua nilai yang hanya berbeda 0,01 bisa beda huruf.',
      rows: [
        { label: '84,99 (Plus/Minus)', value: 'A- (3,75)' },
        { label: '85,00 (Plus/Minus)', value: 'A (4,00)', strong: true },
        { label: '84,99 (Umum 5 Tingkat)', value: 'B (3,00)' },
      ],
    },
    {
      title: 'Nilai 52 dengan skala Umum',
      description: 'Nilai 52 berada di rentang 40,00–54,99.',
      rows: [
        { label: 'Nilai huruf', value: 'D', strong: true },
        { label: 'Bobot', value: '1,00' },
        { label: 'Status umum', value: 'Mengulang / Bersyarat' },
      ],
    },
  ],
  about: {
    title: 'Cara kerja konversi nilai',
    formula: [
      'Plus/Minus: A ≥ 85; A- ≥ 80; B+ ≥ 75; B ≥ 70; B- ≥ 65; C+ ≥ 60; C ≥ 55; D ≥ 40; E < 40',
      'Umum 5 Tingkat: A ≥ 85; B ≥ 70; C ≥ 55; D ≥ 40; E < 40',
    ],
    paragraphs: [
      'Konversi dilakukan dengan mencocokkan nilai angka ke rentang di tabel skala. Batas bawah setiap huruf termasuk dalam huruf tersebut, jadi 85,00 sudah A, sedangkan 84,99 masih A- (atau B pada skala umum).',
      'Bobot skala 4,00 dipakai untuk menghitung IPS dan IPK. Contohnya A = 4,00, A- = 3,75, dan B+ = 3,50. Hasil konversi ini bisa langsung dipakai di Kalkulator IPS.',
      'Status Lulus untuk A sampai C dan Mengulang / Bersyarat untuk D dan E adalah gambaran umum. Ada kampus yang masih meluluskan nilai D dengan syarat tertentu, dan ada yang mewajibkan minimal C untuk mata kuliah inti.',
      'Kedua skala di sini adalah referensi umum. Setiap sekolah, kampus, dan bahkan program studi bisa memakai ambang batas yang berbeda. Selalu cek pedoman akademik institusimu.',
    ],
  },
  faqs: [
    {
      question: 'Nilai 84,99 dapat huruf apa?',
      answer:
        'Pada skala Plus/Minus, 84,99 masuk A- dengan bobot 3,75. Pada skala Umum 5 Tingkat, 84,99 masuk B dengan bobot 3,00. Nilai A dimulai tepat dari 85,00.',
    },
    {
      question: 'Skala mana yang harus saya pilih?',
      answer:
        'Pilih yang sesuai dengan kampus atau sekolahmu. Jika transkrip memakai huruf seperti A- atau B+, pilih Plus/Minus. Jika hanya A, B, C, D, E, pilih Umum 5 Tingkat.',
    },
    {
      question: 'Bagaimana jika batas nilai kampus saya berbeda?',
      answer:
        'Gunakan tabel di halaman ini sebagai perbandingan saja, lalu ikuti tabel resmi kampusmu. Untuk menghitung IPS dengan bobot khusus, gunakan opsi Bobot manual di Kalkulator IPS.',
    },
    {
      question: 'Apakah nilai dengan 3 angka desimal bisa dipakai?',
      answer: 'Belum. Nilai dibatasi 2 angka di belakang koma agar batas seperti 84,99 dan 85,00 jelas.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-ips', 'kalkulator-nilai-akhir', 'kalkulator-ipk', 'kalkulator-persentase-nilai'],
}
