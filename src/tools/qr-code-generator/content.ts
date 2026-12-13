import type { ToolPageContent } from '@/tools/types'

export const qrCodeContent: ToolPageContent = {
  slug: 'qr-code-generator',
  seoTitle: 'QR Code Generator Gratis: Buat QR dari Link, Teks, atau WhatsApp',
  seoDescription:
    'Buat QR Code dari link, teks, atau nomor WhatsApp secara instan lalu unduh sebagai gambar PNG. Bisa atur ukuran dan tingkat koreksi error. Gratis tanpa daftar.',
  intro:
    'Ubah link, teks, atau nomor WhatsApp menjadi QR Code yang bisa dipindai kamera HP. Pilih ukuran gambar, atur tingkat koreksi error, lalu unduh sebagai PNG untuk dicetak di menu, kemasan, atau brosur.',
  howTo: [
    'Ketik atau tempel isi QR Code di kolom Teks atau link, misalnya alamat website atau link WhatsApp.',
    'Pilih Ukuran gambar: Kecil (200×200), Sedang (300×300), atau Besar (400×400 piksel).',
    'Pilih Tingkat koreksi error. M sudah cukup untuk kebanyakan keperluan.',
    'Tekan Buat QR Code. QR Code langsung muncul di bagian Hasil.',
    'Tekan Unduh PNG untuk menyimpan gambar qr-code.png, lalu coba pindai dengan kamera HP.',
  ],
  examples: [
    {
      title: 'QR Code link WhatsApp toko',
      description: 'Pemilik warung ingin pembeli langsung chat lewat WhatsApp dengan nomor 0812-3456-7890.',
      rows: [
        { label: 'Isi QR Code', value: 'https://wa.me/6281234567890', code: true },
        { label: 'Ukuran & koreksi', value: 'Sedang, M (15%)' },
        { label: 'Hasil', value: 'QR versi 2 (25×25 kotak)', strong: true },
      ],
    },
    {
      title: 'QR Code menu untuk dicetak',
      description: 'Kafe mencetak QR Code link menu digital di meja dan menempelkan logo kecil di tengahnya.',
      rows: [
        { label: 'Isi QR Code', value: 'https://contoh.id/menu', code: true },
        { label: 'Ukuran & koreksi', value: 'Besar, H (30%)' },
        { label: 'Alasan memilih H', value: 'Tetap terbaca walau tertutup logo', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja dan spesifikasi QR Code',
    formula: [
      'Isi teks disimpan sebagai byte UTF-8 (huruf beraksen dan emoji didukung)',
      'Ukuran kotak = bilangan bulat piksel, agar gambar tajam dan tidak buram',
      'Margin putih (quiet zone) minimal 4 kotak di setiap sisi',
    ],
    paragraphs: [
      'QR Code dibuat langsung di browser perangkatmu. Teks yang kamu isi tidak dikirim ke server mana pun, jadi aman untuk link pribadi atau data internal.',
      'Tingkat koreksi error menentukan seberapa banyak bagian QR Code yang boleh rusak atau tertutup tetapi masih bisa dibaca: L sekitar 7%, M 15%, Q 25%, dan H 30%. Semakin tinggi tingkatnya, semakin padat pola kotaknya.',
      'QR Code selalu digambar hitam di atas latar putih bersih dengan margin putih di sekelilingnya, juga saat website dalam mode gelap. Kontras ini dibutuhkan agar kamera HP bisa memindai dengan cepat.',
      'Batas isi adalah 2.000 karakter. Teks yang sangat panjang membuat QR Code padat dan sulit dipindai, terutama jika dicetak kecil. Untuk teks panjang, pilih ukuran Besar dan tingkat koreksi L atau M.',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana cara membuat QR Code WhatsApp?',
      answer:
        'Isi dengan link https://wa.me/ diikuti nomor berawalan 62 tanpa tanda + dan tanpa angka 0 di depan, misalnya https://wa.me/6281234567890. Saat dipindai, WhatsApp langsung membuka chat ke nomor tersebut.',
    },
    {
      question: 'Apakah QR Code ini bisa kedaluwarsa?',
      answer:
        'Tidak. QR Code ini statis: isinya tersimpan langsung di dalam pola kotak, bukan di server. QR Code tetap bisa dipindai selamanya selama link atau teks di dalamnya masih berlaku.',
    },
    {
      question: 'Tingkat koreksi error mana yang sebaiknya dipilih?',
      answer:
        'Pilih M untuk kebanyakan keperluan. Pilih Q atau H jika QR Code akan dicetak di tempat yang mudah kotor atau tergores, atau jika ingin menempelkan logo kecil di tengahnya. Pilih L jika isinya sangat panjang.',
    },
    {
      question: 'Kenapa muncul pesan teks terlalu panjang untuk tingkat koreksi tertentu?',
      answer:
        'Setiap tingkat koreksi punya kapasitas berbeda. Tingkat H paling banyak menyimpan cadangan sehingga muat lebih sedikit teks. Turunkan tingkat koreksi ke L atau M, atau persingkat teksnya.',
    },
    {
      question: 'Apakah gambar bisa dipakai untuk dicetak?',
      answer:
        'Bisa. Unduh ukuran Besar (400×400 piksel) agar hasil cetak tetap tajam. Setelah dicetak, selalu coba pindai dulu dengan beberapa HP sebelum dipakai secara luas.',
    },
  ],
  related: ['barcode-generator', 'url-encoder', 'password-generator', 'uuid-generator'],
}
