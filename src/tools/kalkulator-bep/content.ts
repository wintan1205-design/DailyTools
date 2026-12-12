import type { ToolPageContent } from '@/tools/types'

export const bepContent: ToolPageContent = {
  slug: 'kalkulator-bep',
  seoTitle: 'Kalkulator BEP Online: Hitung Titik Impas (Break Even Point)',
  seoDescription:
    'Hitung BEP atau titik impas usaha: berapa produk yang harus terjual dan berapa omzet agar balik modal. Lengkap dengan margin kontribusi dan contoh.',
  intro:
    'Masukkan biaya tetap, harga jual, dan biaya variabel per produk. Kalkulator ini menghitung titik impas (BEP): jumlah produk dan omzet minimal agar pendapatanmu sama dengan total biaya, tidak untung dan tidak rugi.',
  howTo: [
    'Isi Total biaya tetap, yaitu biaya yang tetap dibayar berapa pun penjualannya, misalnya sewa tempat, gaji, dan cicilan alat dalam satu bulan.',
    'Isi Harga jual per produk.',
    'Isi Biaya variabel per produk, yaitu biaya yang muncul setiap kali satu produk dibuat atau dijual, misalnya bahan baku dan kemasan. Isi 0 jika tidak ada.',
    'Tekan Hitung. Jumlah produk untuk mencapai titik impas tampil besar, lengkap dengan omzet BEP dan margin kontribusi.',
    'Tekan Salin hasil untuk menyimpan perhitungan, atau Reset untuk mencoba angka lain.',
  ],
  examples: [
    {
      title: 'Usaha camilan rumahan',
      description: 'Biaya tetap Rp1.000.000 per bulan, harga jual Rp50.000, biaya variabel Rp30.000 per produk.',
      rows: [
        { label: 'Margin kontribusi (50.000 − 30.000)', value: 'Rp20.000' },
        { label: 'BEP unit (1.000.000 ÷ 20.000)', value: '50 unit', strong: true },
        { label: 'BEP Rupiah (50 × 50.000)', value: 'Rp2.500.000' },
      ],
    },
    {
      title: 'Hasil pembagian tidak bulat',
      description: 'Biaya tetap Rp5.000.000, harga jual Rp25.000, biaya variabel Rp10.000 per produk.',
      rows: [
        { label: 'Margin kontribusi (25.000 − 10.000)', value: 'Rp15.000' },
        { label: 'BEP teoritis (5.000.000 ÷ 15.000)', value: '333,33 unit' },
        { label: 'Omzet BEP teoritis (333,33 × 25.000)', value: 'Rp8.333.333,33' },
        { label: 'Produk minimum, dibulatkan ke atas', value: '334 unit', strong: true },
        { label: 'Omzet minimum (334 × 25.000)', value: 'Rp8.350.000' },
      ],
    },
    {
      title: 'Jasa tanpa biaya variabel',
      description: 'Kursus online dengan biaya tetap Rp3.000.000 per bulan, harga Rp150.000 per peserta, tanpa biaya variabel.',
      rows: [
        { label: 'Margin kontribusi (150.000 − 0)', value: 'Rp150.000' },
        { label: 'BEP unit (3.000.000 ÷ 150.000)', value: '20 peserta', strong: true },
        { label: 'BEP Rupiah (20 × 150.000)', value: 'Rp3.000.000' },
      ],
    },
  ],
  about: {
    title: 'Apa itu BEP dan bagaimana rumusnya',
    formula: [
      'Margin kontribusi = Harga jual − Biaya variabel',
      'BEP teoritis = Biaya tetap ÷ Margin kontribusi (boleh pecahan)',
      'BEP unit (produk minimum) = BEP teoritis dibulatkan ke atas',
      'BEP Rupiah (omzet minimum) = BEP unit × Harga jual',
    ],
    paragraphs: [
      'BEP (Break Even Point) atau titik impas adalah kondisi saat total pendapatan sama dengan total biaya. Pada titik ini usaha tidak untung dan tidak rugi. Setiap produk yang terjual setelah BEP mulai menghasilkan keuntungan.',
      'Margin kontribusi adalah sisa uang dari setiap penjualan setelah dikurangi biaya variabel. Sisa inilah yang dipakai sedikit demi sedikit untuk menutup biaya tetap. Makin besar margin kontribusi, makin cepat titik impas tercapai.',
      'Jumlah produk selalu dibulatkan ke atas karena produk tidak bisa dijual setengah. Jika hasil pembagian 333,33, kamu perlu menjual 334 produk agar benar-benar impas.',
      'Karena itu kalkulator menampilkan dua angka omzet. BEP teoritis adalah titik tepat saat pendapatan sama dengan total biaya, misalnya 333,33 unit atau Rp8.333.333,33. Omzet minimum adalah omzet dari jumlah produk yang sudah dibulatkan, misalnya 334 unit atau Rp8.350.000. Omzet minimum bisa sedikit lebih besar dari BEP teoritis, dan selisihnya adalah untung kecil akibat pembulatan.',
      'Harga jual harus lebih besar dari biaya variabel. Jika sama atau lebih kecil, setiap penjualan tidak menyisakan uang untuk biaya tetap, sehingga titik impas tidak pernah tercapai.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda biaya tetap dan biaya variabel?',
      answer:
        'Biaya tetap jumlahnya sama berapa pun produk yang terjual, misalnya sewa, gaji karyawan tetap, dan internet. Biaya variabel naik turun mengikuti jumlah produk, misalnya bahan baku, kemasan, dan ongkos kirim per pesanan.',
    },
    {
      question: 'Kenapa muncul pesan BEP tidak dapat dicapai?',
      answer:
        'Pesan ini muncul jika harga jual sama dengan atau lebih kecil dari biaya variabel per produk. Dalam kondisi itu, setiap penjualan tidak menutup biaya tetap sama sekali. Naikkan harga jual atau cari cara menurunkan biaya variabel.',
    },
    {
      question: 'Kenapa hasil BEP dibulatkan ke atas?',
      answer:
        'Produk tidak bisa dijual dalam pecahan. Jika hitungan menghasilkan 333,33 unit, menjual 333 unit masih sedikit rugi. Karena itu kalkulator membulatkan ke atas menjadi 334 unit.',
    },
    {
      question: 'Periode biaya tetap sebaiknya per bulan atau per tahun?',
      answer:
        'Bebas, asalkan konsisten. Jika biaya tetap yang kamu masukkan per bulan, hasil BEP berarti jumlah produk yang harus terjual setiap bulan agar impas.',
    },
    {
      question: 'Bagaimana cara mempercepat tercapainya BEP?',
      answer:
        'Ada tiga cara: menaikkan harga jual, menurunkan biaya variabel per produk, atau menekan biaya tetap. Coba ubah angkanya di kalkulator untuk melihat mana yang paling berpengaruh pada usahamu.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-hpp', 'kalkulator-harga-jual', 'kalkulator-target-penjualan', 'kalkulator-keuntungan'],
}
