import type { ToolPageContent } from '@/tools/types'

export const paintContent: ToolPageContent = {
  slug: 'kalkulator-kebutuhan-cat',
  seoTitle: 'Kalkulator Kebutuhan Cat Tembok: Hitung Liter dan Jumlah Kaleng',
  seoDescription:
    'Hitung kebutuhan cat tembok dalam liter dan jumlah kaleng 2,5 L atau pail 20 L dari panjang, tinggi dinding, jumlah lapisan, dan daya sebar cat.',
  intro:
    'Sebelum belanja cat, hitung dulu berapa liter yang dibutuhkan. Masukkan ukuran dinding, jumlah lapisan, dan daya sebar cat, lalu lihat perkiraan jumlah kaleng atau pail yang perlu dibeli.',
  howTo: [
    'Isi Total panjang dinding. Untuk satu ruangan, jumlahkan semua sisi, misalnya 4 + 3 + 4 + 3 = 14 meter.',
    'Isi Tinggi dinding dalam meter, misalnya 2,8.',
    'Jumlah lapisan otomatis 2 lapis dan daya sebar 10 m² per liter. Ubah sesuai keterangan di kemasan cat.',
    'Isi Luas pintu / jendela yang tidak dicat. Biarkan 0 jika tidak ada.',
    'Tekan Hitung untuk melihat total liter, jumlah kaleng 2,5 L, atau pail 20 L. Salin hasil atau Bagikan untuk dibawa ke toko bangunan.',
  ],
  examples: [
    {
      title: 'Dinding 12 m × 3 m, 2 lapis',
      description: 'Tanpa pintu/jendela, daya sebar 10 m² per liter.',
      rows: [
        { label: 'Luas bersih (12 × 3)', value: '36 m²' },
        { label: 'Total luas pengecatan (36 × 2)', value: '72 m²' },
        { label: 'Kebutuhan cat (72 ÷ 10)', value: '7,2 liter', strong: true },
        { label: 'Kaleng 2,5 L (7,2 ÷ 2,5 = 2,88, dibulatkan ke atas)', value: '3 kaleng' },
        { label: 'Atau pail 20 L', value: '1 pail' },
      ],
    },
    {
      title: 'Kamar 4 × 3 m, tinggi 2,8 m',
      description: 'Ada pintu 1,8 m² dan jendela 1,5 m², 2 lapis, daya sebar 12 m² per liter.',
      rows: [
        { label: 'Luas kotor ((4 + 3 + 4 + 3) × 2,8)', value: '39,2 m²' },
        { label: 'Luas bersih (39,2 − 3,3)', value: '35,9 m²' },
        { label: 'Kebutuhan cat (35,9 × 2 ÷ 12)', value: '5,98 liter', strong: true },
        { label: 'Kaleng 2,5 L', value: '3 kaleng' },
      ],
    },
  ],
  about: {
    title: 'Rumus kebutuhan cat',
    formula: [
      'Luas kotor = Panjang dinding × Tinggi dinding',
      'Luas bersih = Luas kotor − Luas pintu/jendela',
      'Kebutuhan cat (liter) = Luas bersih × Jumlah lapisan ÷ Daya sebar',
      'Jumlah kaleng = Kebutuhan cat ÷ 2,5 (dibulatkan ke atas)',
      'Jumlah pail = Kebutuhan cat ÷ 20 (dibulatkan ke atas)',
    ],
    paragraphs: [
      'Daya sebar adalah berapa meter persegi yang bisa ditutup 1 liter cat untuk satu lapis. Angkanya berbeda tiap merek dan jenis cat, biasanya tertulis di kemasan. Jika tidak tahu, 10 m² per liter adalah angka awal yang aman.',
      'Dinding baru, dinding kasar, plester yang menyerap, atau warna yang sangat berbeda dari warna lama biasanya butuh lebih banyak cat. Siapkan cadangan sekitar 10% dan pertimbangkan cat dasar (primer).',
      'Ukuran kaleng 2,5 liter dan pail 20 liter hanya referensi belanja yang umum. Sebagian merek menjual dalam kilogram atau ukuran lain, jadi sesuaikan dengan kemasan di toko.',
    ],
  },
  faqs: [
    {
      question: 'Berapa daya sebar cat tembok pada umumnya?',
      answer:
        'Berbeda tiap merek dan jenis, sering sekitar 8–12 m² per liter per lapis. Selalu cek angka di kemasan cat yang akan kamu beli.',
    },
    {
      question: 'Perlu berapa lapis?',
      answer: 'Umumnya 2 lapis agar warna rata. Dinding baru atau perubahan warna yang mencolok bisa butuh 3 lapis.',
    },
    {
      question: 'Kenapa luas pintu/jendela harus lebih kecil dari luas dinding?',
      answer: 'Karena bagian yang dikurangi tidak mungkin lebih besar dari dindingnya. Jika sama atau lebih besar, tidak ada area yang dicat.',
    },
    {
      question: 'Bagaimana menghitung langit-langit (plafon)?',
      answer: 'Isi panjang ruangan di kolom panjang dan lebar ruangan di kolom tinggi. Misalnya plafon 4 × 3 m: panjang 4, tinggi 3.',
    },
    {
      question: 'Kenapa jumlah kaleng dibulatkan ke atas?',
      answer: 'Agar cat tidak kurang di tengah pekerjaan. Misalnya 7,2 liter butuh 2,88 kaleng, jadi tetap perlu membeli 3 kaleng.',
    },
  ],
  related: ['konversi-luas', 'kalkulator-biaya-listrik', 'konversi-panjang', 'kalkulator-perbandingan-harga'],
}
