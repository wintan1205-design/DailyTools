import type { ToolPageContent } from '@/tools/types'

export const percentageContent: ToolPageContent = {
  slug: 'kalkulator-persentase',
  seoTitle: 'Kalkulator Persentase Online: Hitung Persen & Naik Turun',
  seoDescription:
    'Hitung berapa persen dari suatu nilai, nilai dari persentase, dan persentase kenaikan atau penurunan harga dalam Rupiah. Gratis, cepat, tanpa daftar.',
  intro:
    'Satu kalkulator untuk tiga pertanyaan persen yang paling sering muncul: berapa X% dari sebuah nilai, nilai ini berapa persen dari nilai lain, dan berapa persen sebuah harga naik atau turun.',
  howTo: [
    'Pilih jenis perhitungan: Nilai dari persen, Berapa persen, atau Naik / turun.',
    'Isi dua kolom yang muncul. Titik ribuan pada nominal Rupiah ditambahkan otomatis, dan persen boleh memakai koma desimal seperti 12,5.',
    'Tekan tombol Hitung. Hasil utama tampil besar, lengkap dengan rincian dan kalimat penjelasan.',
    'Pada mode Naik / turun, hasil langsung menyebutkan apakah nilainya naik, turun, atau tetap.',
    'Tekan Salin hasil untuk menyimpan jawabannya, atau Reset untuk mengosongkan semua kolom.',
  ],
  examples: [
    {
      title: 'Nilai dari persen: cashback 20%',
      description: 'Belanja Rp150.000 dengan cashback 20%. Berapa cashback yang didapat?',
      rows: [
        { label: 'Rumus', value: '150.000 × 20 ÷ 100' },
        { label: 'Cashback', value: 'Rp30.000', strong: true },
      ],
    },
    {
      title: 'Berapa persen: porsi pengeluaran',
      description: 'Dari gaji Rp5.000.000, sebanyak Rp1.250.000 dipakai untuk bayar kos. Berapa persen dari gaji?',
      rows: [
        { label: 'Rumus', value: '1.250.000 ÷ 5.000.000 × 100' },
        { label: 'Porsi untuk kos', value: '25%', strong: true },
      ],
    },
    {
      title: 'Kenaikan harga: 100.000 menjadi 125.000',
      description: 'Harga sebuah barang naik dari Rp100.000 menjadi Rp125.000.',
      rows: [
        { label: 'Rumus', value: '(125.000 − 100.000) ÷ 100.000 × 100' },
        { label: 'Perubahan', value: 'Naik 25%', strong: true },
      ],
    },
    {
      title: 'Penurunan harga: 125.000 menjadi 100.000',
      description: 'Kebalikan contoh sebelumnya. Harga turun dari Rp125.000 ke Rp100.000.',
      rows: [
        { label: 'Rumus', value: '(100.000 − 125.000) ÷ 125.000 × 100' },
        { label: 'Perubahan', value: 'Turun 20%', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung persentase',
    formula: [
      'Nilai dari persen = Nilai × Persentase ÷ 100',
      'Persentase = Nilai bagian ÷ Nilai total × 100',
      'Perubahan (%) = (Nilai baru − Nilai awal) ÷ Nilai awal × 100',
    ],
    paragraphs: [
      'Persen berarti "per seratus". Jadi 20% sama dengan 20 dari setiap 100, atau 0,2. Karena itu, mencari 20% dari sebuah nilai cukup dengan mengalikan nilai tersebut dengan 20, lalu membaginya dengan 100.',
      'Untuk mencari persentase, nilai total selalu menjadi pembanding atau 100%. Pada perubahan persentase, pembandingnya adalah nilai awal. Itulah sebabnya nilai total dan nilai awal tidak boleh nol: angka tidak bisa dibagi dengan nol.',
      'Hasil perubahan positif berarti terjadi kenaikan, sedangkan hasil negatif berarti penurunan. Kalkulator ini langsung menuliskannya sebagai "Naik" atau "Turun" agar mudah dibaca. Hasil persen dibulatkan sampai 2 angka di belakang koma, dan nominal Rupiah sampai sen.',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana cara menghitung persen dari suatu angka?',
      answer:
        'Kalikan angka tersebut dengan persentasenya, lalu bagi 100. Contoh: 15% dari Rp200.000 adalah Rp200.000 × 15 ÷ 100 = Rp30.000. Cara cepatnya: 10% didapat dengan menggeser satu angka nol (Rp20.000), lalu tambahkan 5% yaitu setengahnya (Rp10.000).',
    },
    {
      question: 'Kenapa naik 25% lalu turun 25% tidak kembali ke harga awal?',
      answer:
        'Karena dasar perhitungannya berbeda. Rp100.000 naik 25% menjadi Rp125.000. Turun 25% berikutnya dihitung dari Rp125.000, yaitu Rp31.250, sehingga hasilnya Rp93.750. Untuk kembali dari Rp125.000 ke Rp100.000, harga cukup turun 20%.',
    },
    {
      question: 'Apakah hasil persentase bisa lebih dari 100%?',
      answer:
        'Bisa. Jika nilai bagian lebih besar dari nilai total, hasilnya di atas 100%. Contoh: penjualan bulan ini Rp150.000.000 dibanding target Rp100.000.000 berarti tercapai 150%. Pada mode Nilai dari persen, kamu juga boleh mengisi persen di atas 100.',
    },
    {
      question: 'Kenapa nilai total atau nilai awal tidak boleh nol?',
      answer:
        'Kedua nilai itu menjadi pembagi dalam rumus. Pembagian dengan nol tidak punya hasil dalam matematika, jadi kalkulator akan menampilkan pesan dan meminta angka yang lebih dari nol.',
    },
    {
      question: 'Apa beda persen dan poin persentase?',
      answer:
        'Poin persentase adalah selisih langsung antara dua angka persen, sedangkan persen adalah perubahan relatifnya. Jika bunga naik dari 4% menjadi 5%, itu naik 1 poin persentase, tetapi naik 25% jika dihitung dengan rumus perubahan persentase.',
    },
    {
      question: 'Apakah angka desimal dan angka negatif bisa dipakai?',
      answer:
        'Persentase boleh desimal, misalnya 12,5 atau 12.5. Nominal Rupiah memakai bilangan bulat dan tidak boleh negatif. Penurunan tetap bisa dihitung: isi nilai baru yang lebih kecil dari nilai awal pada mode Naik / turun, dan hasilnya akan ditulis "Turun".',
    },
    {
      question: 'Apakah angka yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan berjalan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-diskon', 'kalkulator-kenaikan-harga', 'kalkulator-persentase-nilai', 'kalkulator-margin'],
}
