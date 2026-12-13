import type { ToolPageContent } from '@/tools/types'

export const caseConverterContent: ToolPageContent = {
  slug: 'case-converter',
  seoTitle: 'Case Converter: Ubah Huruf Besar, Huruf Kecil, Title Case, Sentence Case',
  seoDescription:
    'Ubah teks menjadi HURUF BESAR, huruf kecil, Title Case, atau Sentence case dalam satu ketukan, lalu salin hasilnya. Gratis, tanpa daftar, aman di browser.',
  intro:
    'Salah ketik dengan Caps Lock menyala atau perlu merapikan judul? Tempel teks, pilih format huruf, lalu tekan Ubah teks. Hasilnya siap disalin untuk dokumen, judul, caption, atau daftar nama.',
  howTo: [
    'Ketik atau tempel teks di kolom Teks.',
    'Pilih format: UPPERCASE, lowercase, Title Case, atau Sentence case.',
    'Tekan Ubah teks. Teks hasil muncul di bagian Hasil.',
    'Ingin format lain? Cukup pilih format baru, hasil langsung diperbarui.',
    'Tekan Salin hasil untuk menyalin seluruh teks hasil, lalu tempel di tempat yang kamu mau.',
  ],
  examples: [
    {
      title: 'Judul dengan Title Case',
      description: 'Input: "belajar pemrograman web", format Title Case',
      rows: [
        { label: 'Hasil', value: 'Belajar Pemrograman Web', strong: true },
        { label: 'Jumlah karakter / kata', value: '23 / 3' },
      ],
    },
    {
      title: 'Teks yang terketik dengan Caps Lock',
      description: 'Input: "RAPAT DIMULAI JAM 9. JANGAN TERLAMBAT!", format Sentence case',
      rows: [
        { label: 'Hasil', value: 'Rapat dimulai jam 9. Jangan terlambat!', strong: true },
        { label: 'Dengan format lowercase', value: 'rapat dimulai jam 9. jangan terlambat!' },
      ],
    },
  ],
  about: {
    title: 'Penjelasan setiap format huruf',
    formula: [
      'UPPERCASE: semua huruf menjadi kapital (HALO DUNIA)',
      'lowercase: semua huruf menjadi huruf kecil (halo dunia)',
      'Title Case: huruf pertama setiap kata kapital (Halo Dunia)',
      'Sentence case: huruf pertama setiap kalimat kapital (Halo dunia. Apa kabar?)',
    ],
    paragraphs: [
      'Title Case membuat huruf pertama setiap kata menjadi kapital dan sisanya huruf kecil. Kata dipisahkan spasi, jadi kata ulang seperti "anak-anak" menjadi "Anak-anak". Tanda kutip atau kurung di depan kata dilewati, misalnya "(halo" menjadi "(Halo".',
      'Sentence case mengubah semua huruf menjadi kecil, lalu menjadikan kapital huruf pertama di awal teks dan setelah tanda titik, tanda seru, atau tanda tanya yang diikuti spasi. Titik di dalam angka atau alamat web, seperti 3.5 atau contoh.com, tidak dianggap akhir kalimat.',
      'Karena huruf lain dijadikan kecil, nama orang, nama kota, dan singkatan (misalnya DKI atau UMKM) perlu dicek ulang setelah memakai Title Case atau Sentence case. Spasi, Enter, angka, tanda baca, dan emoji tidak berubah.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda Title Case dan Sentence case?',
      answer:
        'Title Case mengkapitalkan huruf pertama setiap kata, cocok untuk judul. Sentence case hanya mengkapitalkan huruf pertama setiap kalimat, cocok untuk paragraf biasa.',
    },
    {
      question: 'Apakah Title Case di sini mengikuti aturan judul bahasa Indonesia (EYD)?',
      answer:
        'Belum sepenuhnya. Menurut EYD, kata tugas seperti "di", "dan", "yang" di tengah judul ditulis huruf kecil, sedangkan alat ini mengkapitalkan semua kata. Ubah kata tugas tersebut secara manual jika perlu.',
    },
    {
      question: 'Kenapa singkatan saya berubah menjadi huruf kecil?',
      answer:
        'Title Case dan Sentence case menjadikan huruf selain huruf pertama menjadi kecil, jadi "UMKM" menjadi "Umkm". Perbaiki singkatan secara manual setelah menyalin hasil.',
    },
    {
      question: 'Apakah teks saya dikirim ke server?',
      answer: 'Tidak. Konversi dilakukan langsung di browser perangkatmu dan teks tidak disimpan.',
    },
    {
      question: 'Berapa panjang teks yang bisa diubah?',
      answer: 'Maksimal 200.000 karakter sekali proses, cukup untuk dokumen puluhan halaman.',
    },
  ],
  related: ['remove-extra-spaces', 'text-reverser', 'character-counter', 'word-counter'],
}
