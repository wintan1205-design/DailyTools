import type { ToolPageContent } from '@/tools/types'

export const barcodeContent: ToolPageContent = {
  slug: 'barcode-generator',
  seoTitle: 'Barcode Generator: Buat Barcode CODE128, EAN-13, dan CODE39 Gratis',
  seoDescription:
    'Buat barcode CODE128, EAN-13, atau CODE39 untuk label produk dan inventaris, lalu unduh sebagai PNG. Digit cek EAN-13 dihitung otomatis. Gratis, tanpa daftar.',
  intro:
    'Buat barcode untuk label produk, kode barang di gudang, atau kartu inventaris. Pilih format CODE128, EAN-13, atau CODE39, isi kodenya, lalu unduh gambar PNG yang siap dicetak.',
  howTo: [
    'Pilih Format barcode: CODE128 untuk kode bebas berisi huruf dan angka, EAN-13 untuk kode produk retail, atau CODE39 untuk label inventaris.',
    'Isi Data / kode barcode sesuai aturan format yang dipilih (lihat petunjuk di bawah kolom).',
    'Tekan Buat Barcode. Barcode dan teksnya muncul di bagian Hasil.',
    'Tekan Unduh PNG untuk menyimpan gambar barcode.png.',
    'Cetak, lalu coba pindai dengan pemindai barcode atau aplikasi pemindai di HP sebelum dipakai.',
  ],
  examples: [
    {
      title: 'EAN-13 dari 12 digit',
      description: 'Kode produk 899999909999 (12 digit) diisi tanpa digit cek.',
      rows: [
        { label: 'Perhitungan digit cek', value: '(10 − 188 mod 10) mod 10 = 2' },
        { label: 'Kode lengkap', value: '8999999099992', strong: true, code: true },
      ],
    },
    {
      title: 'CODE128 untuk nomor faktur',
      description: 'Toko memberi barcode pada setiap faktur agar mudah dicari saat retur.',
      rows: [
        { label: 'Data', value: 'INV-2026-001', code: true },
        { label: 'Format', value: 'CODE128' },
        { label: 'Hasil', value: 'Barcode berisi INV-2026-001', strong: true },
      ],
    },
  ],
  about: {
    title: 'Spesifikasi setiap format barcode',
    formula: [
      'CODE128: ASCII 32–126 (huruf, angka, spasi, simbol), 1–80 karakter',
      'EAN-13: 12 digit + 1 digit cek; digit cek = (10 − (Σ digit ganjil × 1 + Σ digit genap × 3) mod 10) mod 10',
      'CODE39: A–Z, 0–9, spasi, - . $ / + %, 1–40 karakter, diapit tanda *',
    ],
    table: {
      caption: 'Perbandingan format barcode',
      headers: ['Format', 'Isi yang didukung', 'Cocok untuk'],
      rows: [
        ['CODE128', 'Huruf besar/kecil, angka, simbol', 'Nomor faktur, resi, kode internal'],
        ['EAN-13', '13 digit angka', 'Produk retail di toko dan minimarket'],
        ['CODE39', 'Huruf kapital, angka, 7 simbol', 'Label rak, aset, dan inventaris'],
      ],
    },
    paragraphs: [
      'CODE128 paling fleksibel dan padat. Untuk deretan angka yang panjang, barcode otomatis memakai mode khusus angka (2 digit per simbol) sehingga lebih pendek. Digit cek dihitung otomatis dan tidak tampil di teks.',
      'EAN-13 dipakai pada produk retail. Jika kamu mengisi 12 digit, digit cek ke-13 dihitung otomatis. Jika mengisi 13 digit, digit terakhir diperiksa agar tidak salah ketik. Untuk dijual di toko ritel, kode EAN resmi biasanya didaftarkan melalui GS1 Indonesia.',
      'CODE39 sederhana dan bisa dibaca hampir semua pemindai, tetapi barcode-nya lebih panjang dan hanya mendukung huruf kapital.',
      'Barcode selalu digambar hitam di atas latar putih bersih dengan ruang kosong di kiri dan kanan, juga saat website dalam mode gelap, karena pemindai membutuhkan kontras dan ruang kosong tersebut.',
    ],
  },
  faqs: [
    {
      question: 'Format barcode mana yang sebaiknya dipilih?',
      answer:
        'Pakai CODE128 untuk kode internal seperti nomor faktur atau SKU yang berisi huruf dan angka. Pakai EAN-13 jika produk akan dijual di toko ritel. Pakai CODE39 jika pemindai yang tersedia sudah lama atau hanya mendukung CODE39.',
    },
    {
      question: 'Apa itu digit cek pada EAN-13?',
      answer:
        'Digit cek adalah angka ke-13 yang dihitung dari 12 angka sebelumnya. Pemindai memakainya untuk memastikan barcode terbaca dengan benar. Jika digit ke-13 yang kamu isi salah, tools ini memberi tahu angka yang seharusnya.',
    },
    {
      question: 'Apakah barcode EAN-13 dari sini bisa langsung dipakai untuk dijual di minimarket?',
      answer:
        'Gambar barcode-nya sah dan bisa dipindai, tetapi nomor EAN untuk produk ritel umumnya harus resmi terdaftar agar tidak bentrok dengan produk lain. Hubungi GS1 Indonesia untuk mendapatkan nomor resmi.',
    },
    {
      question: 'Kenapa huruf kecil ditolak di CODE39?',
      answer:
        'CODE39 standar hanya mengenal huruf kapital. Ubah huruf kecil menjadi huruf kapital, atau pilih CODE128 yang mendukung huruf besar dan kecil.',
    },
  ],
  related: ['qr-code-generator', 'kalkulator-hpp', 'kalkulator-harga-jual', 'uuid-generator'],
}
