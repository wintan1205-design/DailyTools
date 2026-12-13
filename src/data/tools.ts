import type { CategoryId } from './categories'

/**
 * Status tools:
 * - 'coming-soon': sudah terdaftar, halaman belum dibuat (Phase 2 dan seterusnya).
 * - 'available': halaman tools sudah berfungsi dan bisa dibuka.
 */
export type ToolStatus = 'coming-soon' | 'available'

export interface Tool {
  /** URL halaman tools, tanpa garis miring di depan. Contoh: 'kalkulator-diskon'. */
  slug: string
  name: string
  category: CategoryId
  /** Deskripsi singkat untuk kartu dan hasil pencarian. */
  description: string
  /** Kata kunci tambahan agar pencarian lebih mudah. */
  keywords: string[]
  status: ToolStatus
  popular?: boolean
  recommended?: boolean
}

/** Daftar lengkap 50 tools sesuai Master Blueprint DailyTools. */
export const TOOLS: Tool[] = [
  // ── Finance ──────────────────────────────────────────────
  { slug: 'kalkulator-diskon', name: 'Kalkulator Diskon', category: 'finance', description: 'Hitung nominal diskon dan harga akhir setelah potongan.', keywords: ['diskon', 'potongan harga', 'promo', 'sale', 'discount'], status: 'available', popular: true },
  { slug: 'kalkulator-cicilan', name: 'Kalkulator Cicilan', category: 'finance', description: 'Estimasi cicilan bulanan dengan metode flat atau anuitas.', keywords: ['cicilan', 'kredit', 'pinjaman', 'angsuran', 'flat', 'anuitas', 'efektif', 'kpr'], status: 'available', popular: true },
  { slug: 'kalkulator-tabungan', name: 'Kalkulator Tabungan', category: 'finance', description: 'Proyeksi saldo akhir tabungan dari setoran rutin dan bunga.', keywords: ['tabungan', 'menabung', 'setoran', 'saldo', 'saving'], status: 'available' },
  { slug: 'kalkulator-bunga', name: 'Kalkulator Bunga', category: 'finance', description: 'Hitung bunga tunggal atau bunga majemuk dari modal awal.', keywords: ['bunga', 'majemuk', 'tunggal', 'sederhana', 'compound', 'interest', 'deposito'], status: 'available' },
  { slug: 'split-bill', name: 'Split Bill', category: 'finance', description: 'Bagi tagihan bersama rata per orang, termasuk pajak dan service.', keywords: ['bagi tagihan', 'patungan', 'split', 'bill', 'makan bersama', 'service charge'], status: 'available', popular: true },
  { slug: 'kalkulator-persentase', name: 'Kalkulator Persentase', category: 'finance', description: 'Hitung persentase, nilai dari persen, dan perubahan persentase.', keywords: ['persen', 'persentase', 'percent', '%'], status: 'available', recommended: true },
  { slug: 'kalkulator-pajak', name: 'Kalkulator Pajak', category: 'finance', description: 'Hitung pajak dan total akhir dengan tarif yang kamu tentukan sendiri.', keywords: ['pajak', 'ppn', 'tax', 'tarif', 'dpp', 'harga termasuk pajak', 'harga sebelum pajak'], status: 'available' },
  { slug: 'kalkulator-tip', name: 'Kalkulator Tip', category: 'finance', description: 'Hitung total tip dan pembagiannya per orang.', keywords: ['tip', 'tips', 'restoran', 'tagihan', 'per orang', 'makan bersama'], status: 'available' },
  { slug: 'kalkulator-kenaikan-harga', name: 'Kalkulator Kenaikan Harga', category: 'finance', description: 'Hitung harga baru setelah kenaikan persentase tertentu.', keywords: ['kenaikan harga', 'naik', 'inflasi', 'harga baru', 'naik persen'], status: 'available' },
  { slug: 'kalkulator-perbandingan-harga', name: 'Kalkulator Perbandingan Harga', category: 'finance', description: 'Bandingkan harga per satuan dan temukan pilihan paling hemat.', keywords: ['bandingkan harga', 'harga per satuan', 'hemat', 'murah', 'per gram', 'per ml', 'kemasan'], status: 'available', recommended: true },

  // ── Business & UMKM ─────────────────────────────────────
  { slug: 'kalkulator-hpp', name: 'Kalkulator HPP', category: 'business', description: 'Hitung harga pokok produksi (HPP) per unit produk.', keywords: ['hpp', 'harga pokok', 'modal', 'biaya produksi', 'umkm'], status: 'available', popular: true },
  { slug: 'kalkulator-keuntungan', name: 'Kalkulator Keuntungan', category: 'business', description: 'Hitung keuntungan dari total pendapatan dikurangi total biaya.', keywords: ['untung', 'laba', 'profit', 'rugi'], status: 'available' },
  { slug: 'kalkulator-margin', name: 'Kalkulator Margin', category: 'business', description: 'Hitung persentase margin keuntungan terhadap pendapatan.', keywords: ['margin', 'profit margin', 'laba'], status: 'available', recommended: true },
  { slug: 'kalkulator-markup', name: 'Kalkulator Markup', category: 'business', description: 'Hitung persentase markup keuntungan terhadap modal.', keywords: ['markup', 'mark up', 'modal'], status: 'available' },
  { slug: 'kalkulator-bep', name: 'Kalkulator BEP', category: 'business', description: 'Hitung titik impas (break even point) dalam jumlah unit.', keywords: ['bep', 'break even', 'titik impas', 'balik modal'], status: 'available', recommended: true },
  { slug: 'kalkulator-harga-jual', name: 'Kalkulator Harga Jual', category: 'business', description: 'Tentukan harga jual dari HPP dan target profit margin.', keywords: ['harga jual', 'pricing', 'menentukan harga'], status: 'available' },
  { slug: 'kalkulator-komisi', name: 'Kalkulator Komisi', category: 'business', description: 'Hitung komisi penjualan dan sisa penjualan setelah komisi.', keywords: ['komisi', 'sales', 'fee', 'agen'], status: 'available' },
  { slug: 'kalkulator-target-penjualan', name: 'Kalkulator Target Penjualan', category: 'business', description: 'Hitung jumlah produk dan target harian untuk mencapai target omzet.', keywords: ['target penjualan', 'omzet', 'sales target'], status: 'available' },

  // ── Education ───────────────────────────────────────────
  { slug: 'kalkulator-ipk', name: 'Kalkulator IPK', category: 'education', description: 'Hitung IPK dari IPS tiap semester atau gabungkan IPK lama dengan semester baru.', keywords: ['ipk', 'gpa', 'indeks prestasi', 'indeks prestasi kumulatif', 'kuliah', 'mahasiswa', 'cum laude', 'predikat kelulusan'], status: 'available', popular: true },
  { slug: 'kalkulator-ips', name: 'Kalkulator IPS', category: 'education', description: 'Hitung IPS satu semester dari SKS dan nilai huruf tiap mata kuliah.', keywords: ['ips', 'indeks prestasi semester', 'kuliah', 'sks', 'nilai huruf', 'bobot mutu', 'khs'], status: 'available' },
  { slug: 'kalkulator-nilai-akhir', name: 'Kalkulator Nilai Akhir', category: 'education', description: 'Hitung nilai akhir dari beberapa komponen dan bobotnya.', keywords: ['nilai akhir', 'bobot', 'uts', 'uas', 'tugas', 'nilai rapor', 'praktikum', 'kehadiran'], status: 'available' },
  { slug: 'kalkulator-rata-rata', name: 'Kalkulator Rata-rata', category: 'education', description: 'Hitung rata-rata, median, nilai tertinggi, dan terendah dari sekumpulan angka.', keywords: ['rata-rata', 'mean', 'average', 'median', 'nilai tengah', 'rata rata nilai'], status: 'available' },
  { slug: 'kalkulator-persentase-nilai', name: 'Kalkulator Persentase Nilai', category: 'education', description: 'Ubah skor menjadi persen atau cari skor minimal untuk target KKM.', keywords: ['persentase nilai', 'skor', 'nilai ujian', 'kkm', 'skor minimal', 'nilai persen'], status: 'available' },
  { slug: 'kalkulator-konversi-nilai', name: 'Kalkulator Konversi Nilai', category: 'education', description: 'Konversi nilai angka ke huruf sesuai skala yang dipakai.', keywords: ['konversi nilai', 'nilai huruf', 'skala nilai', 'angka ke huruf', 'bobot nilai', 'a-', 'b+'], status: 'available' },
  { slug: 'word-counter', name: 'Word Counter', category: 'education', description: 'Hitung jumlah kata, karakter, kalimat, paragraf, dan waktu baca teks.', keywords: ['hitung kata', 'jumlah kata', 'word count', 'hitung karakter', 'waktu baca', 'esai'], status: 'available', popular: true },

  // ── Text Tools ──────────────────────────────────────────
  { slug: 'character-counter', name: 'Character Counter', category: 'text-tools', description: 'Hitung total karakter, huruf, angka, spasi, kata, dan baris dalam teks.', keywords: ['hitung karakter', 'jumlah huruf', 'character count', 'jumlah karakter', 'tanpa spasi', 'caption', 'batas karakter'], status: 'available' },
  { slug: 'case-converter', name: 'Case Converter', category: 'text-tools', description: 'Ubah teks menjadi huruf besar, kecil, atau kapital tiap kata.', keywords: ['huruf besar', 'huruf kecil', 'uppercase', 'lowercase', 'kapital', 'title case', 'sentence case', 'caps lock'], status: 'available', recommended: true },
  { slug: 'remove-duplicate-lines', name: 'Remove Duplicate Lines', category: 'text-tools', description: 'Hapus baris yang sama dari daftar atau teks panjang.', keywords: ['hapus duplikat', 'baris ganda', 'duplicate', 'baris sama', 'daftar unik', 'data kembar'], status: 'available' },
  { slug: 'text-reverser', name: 'Text Reverser', category: 'text-tools', description: 'Balik urutan huruf, kata, atau baris dalam teks.', keywords: ['balik teks', 'reverse', 'terbalik', 'balik kata', 'balik huruf', 'palindrom'], status: 'available' },
  { slug: 'remove-extra-spaces', name: 'Remove Extra Spaces', category: 'text-tools', description: 'Rapikan teks dengan menghapus spasi ganda dan baris kosong berlebih.', keywords: ['hapus spasi', 'spasi berlebih', 'rapikan teks', 'spasi ganda', 'baris kosong', 'teks pdf'], status: 'available' },
  { slug: 'line-counter', name: 'Line Counter', category: 'text-tools', description: 'Hitung jumlah baris dalam teks, termasuk baris kosong.', keywords: ['hitung baris', 'jumlah baris', 'line count', 'baris kosong', 'jumlah data'], status: 'available' },

  // ── Digital Tools ───────────────────────────────────────
  { slug: 'qr-code-generator', name: 'QR Code Generator', category: 'digital-tools', description: 'Buat QR code dari link atau teks dan unduh gambarnya.', keywords: ['qr', 'qr code', 'kode qr', 'barcode'], status: 'coming-soon', popular: true },
  { slug: 'password-generator', name: 'Password Generator', category: 'digital-tools', description: 'Buat password acak yang kuat langsung di perangkatmu.', keywords: ['password', 'kata sandi', 'sandi acak', 'keamanan'], status: 'coming-soon', popular: true },
  { slug: 'barcode-generator', name: 'Barcode Generator', category: 'digital-tools', description: 'Buat barcode untuk produk atau inventaris.', keywords: ['barcode', 'kode batang', 'produk'], status: 'coming-soon' },
  { slug: 'url-encoder', name: 'URL Encoder', category: 'digital-tools', description: 'Encode dan decode teks agar aman dipakai di URL.', keywords: ['url encode', 'url decode', 'percent encoding'], status: 'coming-soon' },
  { slug: 'base64-converter', name: 'Base64 Converter', category: 'digital-tools', description: 'Ubah teks ke format Base64 dan sebaliknya.', keywords: ['base64', 'encode', 'decode'], status: 'coming-soon' },
  { slug: 'uuid-generator', name: 'UUID Generator', category: 'digital-tools', description: 'Buat UUID versi 4 secara acak untuk kebutuhan aplikasi.', keywords: ['uuid', 'guid', 'id unik'], status: 'coming-soon' },

  // ── Unit Converter ──────────────────────────────────────
  { slug: 'konversi-panjang', name: 'Konversi Panjang', category: 'unit-converter', description: 'Konversi kilometer, meter, sentimeter, inci, kaki, mil, dan lainnya.', keywords: ['meter', 'cm', 'mm', 'inci', 'inch', 'kaki', 'feet', 'yard', 'mil', 'km', 'panjang', 'jarak'], status: 'available' },
  { slug: 'konversi-berat', name: 'Konversi Berat', category: 'unit-converter', description: 'Konversi kilogram, gram, ons, kuintal, ton, pound, dan ounce.', keywords: ['kg', 'gram', 'ons', 'kuintal', 'ton', 'pon', 'pound', 'ounce', 'oz', 'berat', 'massa'], status: 'available' },
  { slug: 'konversi-suhu', name: 'Konversi Suhu', category: 'unit-converter', description: 'Konversi suhu Celsius, Fahrenheit, Kelvin, dan Reamur.', keywords: ['celsius', 'fahrenheit', 'kelvin', 'reamur', 'derajat', 'suhu', 'temperatur'], status: 'available', recommended: true },
  { slug: 'konversi-luas', name: 'Konversi Luas', category: 'unit-converter', description: 'Konversi meter persegi, hektare, are, acre, dan satuan luas lainnya.', keywords: ['m2', 'meter persegi', 'hektare', 'hektar', 'are', 'acre', 'luas tanah', 'luas'], status: 'available' },
  { slug: 'konversi-volume', name: 'Konversi Volume', category: 'unit-converter', description: 'Konversi liter, mililiter, meter kubik, cc, galon, dan sendok.', keywords: ['liter', 'ml', 'cc', 'galon', 'kubik', 'm3', 'sendok', 'gelas', 'volume'], status: 'available' },
  { slug: 'konversi-kecepatan', name: 'Konversi Kecepatan', category: 'unit-converter', description: 'Konversi km/jam, m/detik, mil/jam, knot, dan kaki/detik.', keywords: ['km/jam', 'm/s', 'meter per detik', 'mph', 'knot', 'kecepatan', 'laju'], status: 'available' },

  // ── Lifestyle & Productivity ────────────────────────────
  { slug: 'kalkulator-umur', name: 'Kalkulator Umur', category: 'lifestyle', description: 'Hitung umur secara tepat dalam tahun, bulan, dan hari.', keywords: ['umur', 'usia', 'tanggal lahir', 'age'], status: 'coming-soon', recommended: true },
  { slug: 'date-calculator', name: 'Date Calculator', category: 'lifestyle', description: 'Hitung selisih dua tanggal atau tambah dan kurangi hari.', keywords: ['tanggal', 'selisih hari', 'hitung hari', 'date'], status: 'coming-soon' },
  { slug: 'countdown', name: 'Countdown', category: 'lifestyle', description: 'Hitung mundur menuju tanggal dan acara penting.', keywords: ['hitung mundur', 'countdown', 'timer', 'acara'], status: 'coming-soon' },
  { slug: 'kalkulator-konsumsi-bbm', name: 'Kalkulator Konsumsi BBM', category: 'lifestyle', description: 'Hitung konsumsi dan biaya bahan bakar kendaraan.', keywords: ['bbm', 'bensin', 'konsumsi bahan bakar', 'km/liter'], status: 'coming-soon' },
  { slug: 'kalkulator-biaya-listrik', name: 'Kalkulator Biaya Listrik', category: 'lifestyle', description: 'Perkirakan biaya listrik peralatan rumah dengan tarifmu sendiri.', keywords: ['listrik', 'kwh', 'tagihan listrik', 'watt'], status: 'coming-soon' },
  { slug: 'kalkulator-kebutuhan-cat', name: 'Kalkulator Kebutuhan Cat', category: 'lifestyle', description: 'Perkirakan jumlah cat yang dibutuhkan untuk dinding.', keywords: ['cat', 'cat tembok', 'dinding', 'renovasi'], status: 'coming-soon' },
  { slug: 'world-clock', name: 'World Clock', category: 'lifestyle', description: 'Lihat waktu saat ini di berbagai kota dunia.', keywords: ['jam dunia', 'zona waktu', 'timezone', 'waktu'], status: 'coming-soon' },
]

export const TOOL_MAP: Record<string, Tool> = Object.fromEntries(TOOLS.map((t) => [t.slug, t]))

export const getToolsByCategory = (category: CategoryId): Tool[] =>
  TOOLS.filter((t) => t.category === category)

export const POPULAR_TOOLS = TOOLS.filter((t) => t.popular)
export const RECOMMENDED_TOOLS = TOOLS.filter((t) => t.recommended)

export const toolPath = (tool: Tool): string => `/${tool.slug}`
export const isToolAvailable = (tool: Tool): boolean => tool.status === 'available'
