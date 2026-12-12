import type { ToolPageContent } from '@/tools/types'

export const sellingPriceContent: ToolPageContent = {
  slug: 'kalkulator-harga-jual',
  seoTitle: 'Kalkulator Harga Jual Online: Tentukan Harga dari HPP dan Margin',
  seoDescription:
    'Tentukan harga jual produk dari HPP dan target profit margin. Lihat keuntungan per produk, markup setara, dan saran harga praktis yang dibulatkan.',
  intro:
    'Masukkan HPP atau modal satu produk dan target profit margin yang kamu inginkan. Kalkulator ini menghitung harga jual agar keuntunganmu tepat sebesar persen margin tersebut dari harga jual.',
  howTo: [
    'Isi HPP atau modal per produk. Jika belum tahu, hitung dulu dengan Kalkulator HPP.',
    'Isi Target profit margin, atau ketuk pilihan cepat seperti 30% atau 50%. Margin harus lebih dari 0% dan kurang dari 100%.',
    'Tekan Hitung. Harga jual yang disarankan tampil besar di bagian hasil.',
    'Lihat baris keuntungan dan perbandingan harga jual dengan HPP. Jika perlu, bulatkan harga ke atas agar mudah dibayar, misalnya ke ratusan atau ribuan.',
    'Tekan Salin hasil untuk mencatat harga, atau Reset untuk menghitung produk lain.',
  ],
  examples: [
    {
      title: 'Target margin 30%',
      description: 'Produk dengan HPP Rp100.000 ingin memberi margin 30% dari harga jual.',
      rows: [
        { label: 'Harga jual (100.000 ÷ (1 − 0,30))', value: 'Rp142.857,14', strong: true },
        { label: 'Keuntungan (142.857,14 − 100.000)', value: 'Rp42.857,14' },
        { label: 'Harga praktis (dibulatkan ke atas)', value: 'Rp142.900' },
      ],
    },
    {
      title: 'Target margin 50% untuk minuman',
      description: 'Modal segelas kopi susu Rp9.000, ingin separuh harga jual menjadi keuntungan.',
      rows: [
        { label: 'Harga jual (9.000 ÷ (1 − 0,50))', value: 'Rp18.000', strong: true },
        { label: 'Keuntungan (18.000 − 9.000)', value: 'Rp9.000' },
        { label: 'Markup setara (9.000 ÷ 9.000 × 100)', value: '100%' },
      ],
    },
    {
      title: 'Target margin 20% untuk reseller',
      description: 'Barang dari supplier Rp60.000 dijual dengan target margin 20%.',
      rows: [
        { label: 'Harga jual (60.000 ÷ (1 − 0,20))', value: 'Rp75.000', strong: true },
        { label: 'Keuntungan (75.000 − 60.000)', value: 'Rp15.000' },
        { label: 'Markup setara (15.000 ÷ 60.000 × 100)', value: '25%' },
      ],
    },
  ],
  about: {
    title: 'Rumus harga jual dari target margin',
    formula: ['Harga jual = HPP ÷ (1 − Target margin ÷ 100)', 'Keuntungan = Harga jual − HPP'],
    paragraphs: [
      'Profit margin adalah persen keuntungan yang dihitung dari harga jual. Jika targetmu margin 30%, artinya 30% dari harga jual adalah keuntungan dan 70% sisanya menutup HPP. Karena itu HPP dibagi 0,70 untuk mendapatkan harga jual.',
      'Margin berbeda dengan markup. Markup adalah persen kenaikan yang dihitung dari HPP atau modal. HPP Rp100.000 dengan markup 30% dijual Rp130.000, tetapi margin-nya hanya 23,08%. Untuk margin 30%, harga jualnya harus Rp142.857,14, yang setara markup 42,86%.',
      'Margin tidak mungkin mencapai 100% selama HPP lebih dari nol, karena sebagian harga jual selalu dipakai untuk menutup modal. Itulah sebabnya target margin harus kurang dari 100%.',
      'Hasil dihitung sampai sen. Dalam praktik, harga jual boleh dibulatkan agar mudah dibayar, misalnya ke ratusan atau ribuan terdekat. Membulatkan ke atas menjaga margin tetap sedikit di atas target.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda margin dan markup?',
      answer:
        'Margin dihitung dari harga jual, markup dihitung dari HPP atau modal. Dengan HPP Rp100.000 dan harga jual Rp142.857, keuntungannya Rp42.857: itu margin 30% dari harga jual, tetapi markup 42,86% dari modal.',
    },
    {
      question: 'Kenapa target margin tidak boleh 100% atau lebih?',
      answer:
        'Margin 100% berarti seluruh harga jual adalah keuntungan dan modalnya nol. Selama ada HPP, sebagian harga jual pasti dipakai untuk menutupnya, jadi margin selalu di bawah 100%. Secara rumus, margin 100% juga membuat pembagian dengan nol.',
    },
    {
      question: 'Apakah harga hasil kalkulator harus dipakai persis?',
      answer:
        'Tidak harus. Hasilnya bisa dibulatkan secara praktis, misalnya Rp142.857,14 menjadi Rp142.900 atau Rp145.000. Pembulatan ke atas membuat margin sedikit lebih besar dari target.',
    },
    {
      question: 'Berapa target margin yang wajar?',
      answer:
        'Setiap jenis usaha berbeda. Pertimbangkan harga pesaing, biaya lain di luar HPP seperti sewa, gaji, dan promosi, serta jumlah produk yang bisa terjual. Pastikan keuntungan per produk cukup untuk menutup biaya bulanan.',
    },
    {
      question: 'Apa yang termasuk HPP atau modal?',
      answer:
        'Semua biaya untuk satu produk sampai siap dijual, misalnya bahan baku, tenaga kerja, kemasan, dan ongkos kirim dari supplier. Kamu bisa menghitungnya dengan Kalkulator HPP.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-hpp', 'kalkulator-margin', 'kalkulator-markup', 'kalkulator-bep'],
}
