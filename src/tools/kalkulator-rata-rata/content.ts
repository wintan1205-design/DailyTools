import type { ToolPageContent } from '@/tools/types'

export const averageContent: ToolPageContent = {
  slug: 'kalkulator-rata-rata',
  seoTitle: 'Kalkulator Rata-rata Online: Hitung Mean, Median, Nilai Tertinggi dan Terendah',
  seoDescription:
    'Tempel daftar angka atau nilai ujian, lalu hitung rata-rata (mean), median, nilai tertinggi, terendah, dan totalnya. Mendukung desimal dengan koma.',
  intro:
    'Tempel atau ketik sekumpulan angka, misalnya nilai ujian satu kelas, lalu hitung rata-rata, nilai tengah (median), nilai tertinggi, nilai terendah, dan total penjumlahannya sekaligus.',
  howTo: [
    'Ketik atau tempel angka di kolom Daftar angka. Pisahkan dengan Enter, spasi, titik koma, atau koma yang diikuti spasi.',
    'Untuk angka desimal, tulis koma atau titik tanpa spasi, misalnya 85,5 atau 85.5. Jangan memakai titik ribuan.',
    'Tekan Hitung. Rata-rata tampil besar, diikuti median, nilai tertinggi, terendah, total, dan jumlah data.',
    'Jika ada isian yang bukan angka, kalkulator menyebutkan contohnya agar mudah diperbaiki.',
    'Tekan Salin hasil untuk menyalin ringkasan, atau Reset untuk mengosongkan kolom.',
  ],
  examples: [
    {
      title: 'Lima nilai ujian (jumlah ganjil)',
      description: 'Daftar nilai: 80, 85, 90, 75, 95.',
      rows: [
        { label: 'Jumlah data', value: '5' },
        { label: 'Total (80 + 85 + 90 + 75 + 95)', value: '425' },
        { label: 'Rata-rata (425 ÷ 5)', value: '85', strong: true },
        { label: 'Median (urutan ke-3 dari 75, 80, 85, 90, 95)', value: '85' },
        { label: 'Tertinggi / terendah', value: '95 / 75' },
      ],
    },
    {
      title: 'Empat nilai desimal (jumlah genap)',
      description: 'Daftar nilai: 70,5; 82; 90; 64,5.',
      rows: [
        { label: 'Total', value: '307' },
        { label: 'Rata-rata (307 ÷ 4)', value: '76,75', strong: true },
        { label: 'Median ((70,5 + 82) ÷ 2)', value: '76,25' },
        { label: 'Tertinggi / terendah', value: '90 / 64,5' },
      ],
    },
  ],
  about: {
    title: 'Rumus rata-rata dan median',
    formula: [
      'Rata-rata (mean) = Jumlah semua angka ÷ Banyaknya angka',
      'Median (n ganjil) = angka ke-(n + 1) ÷ 2 setelah diurutkan',
      'Median (n genap) = rata-rata angka ke-(n ÷ 2) dan ke-(n ÷ 2 + 1)',
    ],
    paragraphs: [
      'Rata-rata (mean) menunjukkan nilai umum dari sekumpulan data. Median adalah nilai yang tepat di tengah setelah data diurutkan dari terkecil ke terbesar.',
      'Median berguna saat ada nilai yang sangat jauh berbeda. Contohnya nilai 90, 85, 88, dan 20: rata-ratanya 70,75 karena tertarik oleh nilai 20, sedangkan mediannya 86,5 dan lebih mewakili sebagian besar data.',
      'Koma di antara angka tanpa spasi dibaca sebagai desimal (85,5), sedangkan koma yang diikuti spasi dibaca sebagai pemisah ("80, 85"). Jadi tulisan "80,85" dibaca sebagai satu angka 80,85, bukan dua angka.',
      'Angka negatif dan nol juga didukung. Setiap angka dibatasi antara -1 triliun dan 1 triliun, maksimal 1.000 angka. Hasil ditampilkan sampai 4 angka di belakang koma tanpa nol berlebih.',
    ],
  },
  faqs: [
    {
      question: 'Kenapa "80,85,90" dianggap tidak valid?',
      answer:
        'Karena koma tanpa spasi dibaca sebagai tanda desimal, sehingga "80,85,90" bukan angka yang sah. Tulis "80, 85, 90" (dengan spasi setelah koma), atau pisahkan dengan Enter atau titik koma.',
    },
    {
      question: 'Apa bedanya rata-rata dan median?',
      answer:
        'Rata-rata adalah total dibagi jumlah data. Median adalah nilai tengah setelah data diurutkan. Jika ada nilai yang sangat kecil atau sangat besar, median biasanya lebih mewakili data.',
    },
    {
      question: 'Bisakah saya menempel angka dari Excel atau Google Sheets?',
      answer:
        'Bisa. Salin satu kolom angka lalu tempel di kolom ini. Setiap baris dibaca sebagai satu angka. Pastikan tidak ada titik ribuan, misalnya tulis 1500 bukan 1.500.',
    },
    {
      question: 'Apakah ada batas jumlah angka?',
      answer: 'Maksimal 1.000 angka sekali hitung, dan setiap angka antara -1 triliun sampai 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-nilai-akhir', 'kalkulator-persentase-nilai', 'kalkulator-persentase', 'kalkulator-ipk'],
}
