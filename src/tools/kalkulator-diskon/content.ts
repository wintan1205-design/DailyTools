import type { ToolPageContent } from '@/tools/types'

export const discountContent: ToolPageContent = {
  slug: 'kalkulator-diskon',
  seoTitle: 'Kalkulator Diskon Online: Hitung Potongan & Harga Akhir',
  seoDescription:
    'Hitung diskon dengan cepat. Masukkan harga dan persen diskon, langsung tahu nominal potongan dan harga setelah diskon dalam Rupiah. Gratis, tanpa daftar.',
  intro:
    'Masukkan harga awal dan persentase diskon. Kalkulator ini menghitung berapa rupiah yang kamu hemat dan berapa harga yang perlu dibayar.',
  howTo: [
    'Isi kolom Harga awal dengan harga normal barang sebelum diskon. Titik ribuan muncul otomatis.',
    'Isi Persentase diskon, atau ketuk salah satu pilihan cepat seperti 20% atau 50%.',
    'Tekan tombol Hitung untuk melihat potongan harga dan harga setelah diskon.',
    'Tekan Salin hasil untuk menyimpan hasilnya, atau Reset untuk mulai menghitung barang lain.',
  ],
  examples: [
    {
      title: 'Baju diskon 30%',
      description: 'Kemeja seharga Rp250.000 sedang diskon 30% di akhir musim.',
      rows: [
        { label: 'Potongan (250.000 × 30 / 100)', value: 'Rp75.000' },
        { label: 'Harga setelah diskon', value: 'Rp175.000', strong: true },
      ],
    },
    {
      title: 'HP diskon 15%',
      description: 'Ponsel seharga Rp3.499.000 mendapat diskon 15% saat promo tanggal kembar.',
      rows: [
        { label: 'Potongan (3.499.000 × 15 / 100)', value: 'Rp524.850' },
        { label: 'Harga setelah diskon', value: 'Rp2.974.150', strong: true },
      ],
    },
    {
      title: 'Diskon desimal 12,5%',
      description: 'Sepatu seharga Rp80.000 dengan diskon member 12,5%.',
      rows: [
        { label: 'Potongan (80.000 × 12,5 / 100)', value: 'Rp10.000' },
        { label: 'Harga setelah diskon', value: 'Rp70.000', strong: true },
      ],
    },
    {
      title: 'Diskon bertingkat 50% + 20%',
      description: 'Harga Rp200.000 diskon 50%, lalu diskon lagi 20% dari harga yang sudah turun. Hitung dua kali.',
      rows: [
        { label: 'Setelah diskon 50%', value: 'Rp100.000' },
        { label: 'Setelah diskon 20% berikutnya', value: 'Rp80.000', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung diskon',
    formula: ['Potongan = Harga awal × Persentase diskon ÷ 100', 'Harga setelah diskon = Harga awal − Potongan'],
    paragraphs: [
      'Diskon adalah potongan harga yang dinyatakan dalam persen. Angka persen itu selalu dihitung dari harga awal, bukan dari harga setelah diskon. Karena itu, diskon 20% dari Rp100.000 berarti potongan Rp20.000, dan kamu membayar Rp80.000.',
      'Cara cepat menghitung di kepala: cari dulu 10% dari harga dengan menggeser satu angka nol, lalu kalikan. Misalnya 10% dari Rp350.000 adalah Rp35.000, jadi diskon 30% adalah 3 × Rp35.000 = Rp105.000.',
      'Hasil di kalkulator ini dibulatkan sampai 2 angka di belakang koma (sen). Harga di kasir bisa sedikit berbeda jika toko membulatkan harga atau menambahkan pajak dan biaya lain.',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana cara menghitung diskon secara manual?',
      answer:
        'Kalikan harga awal dengan persentase diskon, lalu bagi 100. Hasilnya adalah nominal potongan. Kurangi harga awal dengan potongan itu untuk mendapatkan harga setelah diskon. Contoh: Rp150.000 × 20 ÷ 100 = Rp30.000, jadi harga akhirnya Rp120.000.',
    },
    {
      question: 'Apakah diskon 50% + 20% sama dengan diskon 70%?',
      answer:
        'Tidak. Diskon kedua dihitung dari harga yang sudah dipotong diskon pertama. Rp100.000 diskon 50% menjadi Rp50.000, lalu diskon 20% menjadi Rp40.000. Total potongannya 60%, bukan 70%. Untuk diskon bertingkat, hitung dua kali: masukkan harga hasil diskon pertama sebagai harga awal perhitungan kedua.',
    },
    {
      question: 'Bagaimana mencari harga asli jika hanya tahu harga setelah diskon?',
      answer:
        'Bagi harga setelah diskon dengan (100 − persen diskon), lalu kalikan 100. Contoh: harga setelah diskon 25% adalah Rp75.000. Maka harga aslinya Rp75.000 ÷ 75 × 100 = Rp100.000.',
    },
    {
      question: 'Apakah persentase diskon boleh desimal?',
      answer:
        'Boleh. Kamu bisa menulis 12,5 atau 12.5, keduanya dibaca sebagai dua belas setengah persen. Persentase harus di antara 0 dan 100.',
    },
    {
      question: 'Kenapa harga di kasir berbeda dengan hasil kalkulator?',
      answer:
        'Kalkulator ini hanya menghitung potongan dari persentase yang kamu masukkan. Toko bisa menambahkan pajak, biaya layanan, atau membulatkan harga, dan sebagian promo punya batas maksimal potongan. Periksa syarat promo di toko tersebut.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: [
    'kalkulator-persentase',
    'kalkulator-perbandingan-harga',
    'kalkulator-kenaikan-harga',
    'kalkulator-pajak',
  ],
}
