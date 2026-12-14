import type { LucideIcon } from 'lucide-react'
import { Briefcase, Coffee, Cpu, GraduationCap, Ruler, Type, Wallet } from 'lucide-react'

export type CategoryId =
  | 'finance'
  | 'business'
  | 'education'
  | 'text-tools'
  | 'digital-tools'
  | 'unit-converter'
  | 'lifestyle'

export interface Category {
  id: CategoryId
  /** Path halaman kategori, sesuai Master Blueprint. */
  slug: `/${CategoryId}`
  name: string
  shortName: string
  icon: LucideIcon
  /** Deskripsi singkat untuk kartu kategori. */
  summary: string
  /** Judul halaman (tag <title>). */
  seoTitle: string
  /** Meta description, unik untuk setiap kategori. */
  seoDescription: string
  /** Paragraf pembuka di halaman kategori. */
  intro: string
  /** Penjelasan tambahan agar konten tiap kategori berbeda dan bermanfaat. */
  about: string[]
}

export const CATEGORIES: Category[] = [
  {
    id: 'finance',
    slug: '/finance',
    name: 'Finance',
    shortName: 'Keuangan',
    icon: Wallet,
    summary: 'Hitung diskon, cicilan, tabungan, bunga, dan bagi tagihan.',
    seoTitle: 'Kalkulator Keuangan Online Gratis',
    seoDescription:
      'Kalkulator keuangan online gratis: diskon, cicilan, tabungan, bunga, split bill, persentase, pajak, dan tip. Mudah dipakai dari HP.',
    intro:
      'Kumpulan kalkulator untuk urusan uang sehari-hari, mulai dari menghitung harga setelah diskon sampai memperkirakan cicilan bulanan.',
    about: [
      'Kategori Finance membantu kamu membuat keputusan belanja dan keuangan pribadi dengan angka yang jelas. Misalnya, membandingkan harga per satuan sebelum membeli, atau membagi tagihan makan bersama teman secara adil.',
      'Hasil perhitungan bersifat estimasi. Untuk keputusan keuangan penting seperti kredit atau pajak, selalu cek kembali dengan ketentuan resmi dari lembaga terkait.',
    ],
  },
  {
    id: 'business',
    slug: '/business',
    name: 'Business & UMKM',
    shortName: 'Bisnis & UMKM',
    icon: Briefcase,
    summary: 'HPP, keuntungan, margin, markup, BEP, dan harga jual.',
    seoTitle: 'Kalkulator Bisnis & UMKM Online Gratis',
    seoDescription:
      'Kalkulator bisnis untuk UMKM: HPP, keuntungan, margin, markup, BEP, harga jual, komisi, dan target penjualan. Gratis tanpa daftar.',
    intro:
      'Alat bantu hitung untuk pemilik usaha kecil dan menengah. Ketahui modal per produk, tentukan harga jual, dan hitung kapan usaha mulai balik modal.',
    about: [
      'Banyak pelaku UMKM menentukan harga hanya berdasarkan perkiraan. Dengan kalkulator HPP, margin, dan markup, kamu bisa melihat berapa keuntungan sebenarnya dari setiap produk yang dijual.',
      'Kalkulator BEP (Break Even Point) membantu memperkirakan berapa unit yang harus terjual agar semua biaya tertutup. Semua perhitungan dilakukan di perangkatmu sendiri.',
    ],
  },
  {
    id: 'education',
    slug: '/education',
    name: 'Education',
    shortName: 'Pendidikan',
    icon: GraduationCap,
    summary: 'IPK, IPS, nilai akhir, rata-rata, dan word counter.',
    seoTitle: 'Kalkulator Pendidikan: IPK, IPS, Nilai Akhir',
    seoDescription:
      'Tools pendidikan untuk pelajar dan mahasiswa: kalkulator IPK, IPS, nilai akhir, rata-rata, persentase nilai, konversi nilai, dan word counter.',
    intro:
      'Tools untuk pelajar, mahasiswa, dan pengajar. Hitung IPK dan IPS, cek nilai akhir berdasarkan bobot, atau hitung jumlah kata tugas.',
    about: [
      'Setiap kampus bisa memiliki skala nilai yang berbeda. Karena itu kalkulator IPK dan IPS di DailyToolsID dirancang agar skala nilainya dapat disesuaikan dengan ketentuan kampus masing-masing.',
      'Word Counter membantu memastikan tulisan, esai, atau tugas sudah memenuhi batas jumlah kata yang diminta.',
    ],
  },
  {
    id: 'text-tools',
    slug: '/text-tools',
    name: 'Text Tools',
    shortName: 'Teks',
    icon: Type,
    summary: 'Hitung karakter, ubah huruf, dan rapikan teks.',
    seoTitle: 'Text Tools Online: Hitung Karakter & Rapikan Teks',
    seoDescription:
      'Alat teks online gratis: character counter, case converter, hapus baris duplikat, balik teks, hapus spasi berlebih, dan hitung baris.',
    intro:
      'Rapikan dan olah teks dengan cepat. Cocok untuk penulis, admin media sosial, dan siapa saja yang sering bekerja dengan teks.',
    about: [
      'Text Tools membantu pekerjaan kecil yang sering memakan waktu, seperti menghapus spasi berlebih dari hasil copy-paste atau mengubah teks menjadi huruf kapital semua.',
      'Teks yang kamu masukkan diproses langsung di browser dan tidak dikirim ke server.',
    ],
  },
  {
    id: 'digital-tools',
    slug: '/digital-tools',
    name: 'Digital Tools',
    shortName: 'Digital',
    icon: Cpu,
    summary: 'QR code, password, barcode, Base64, dan UUID.',
    seoTitle: 'Digital Tools Online: QR Code, Password, UUID',
    seoDescription:
      'Digital tools gratis: QR code generator, password generator, barcode generator, URL encoder, Base64 converter, dan UUID generator.',
    intro:
      'Alat bantu digital untuk kebutuhan teknis sehari-hari, dari membuat QR code untuk usaha sampai membuat password yang kuat.',
    about: [
      'Digital Tools berguna untuk pemilik usaha yang butuh QR code atau barcode, juga untuk developer yang sering mengubah format data seperti Base64 dan URL encoding.',
      'Password Generator nantinya membuat password langsung di perangkatmu memakai fitur acak bawaan browser, tanpa mengirim atau menyimpan password ke server.',
    ],
  },
  {
    id: 'unit-converter',
    slug: '/unit-converter',
    name: 'Unit Converter',
    shortName: 'Konversi Satuan',
    icon: Ruler,
    summary: 'Konversi panjang, berat, suhu, luas, volume, dan kecepatan.',
    seoTitle: 'Konversi Satuan Online: Panjang, Berat, Suhu',
    seoDescription:
      'Konversi satuan online gratis: panjang, berat, suhu, luas, volume, dan kecepatan. Hasil cepat dan mudah dibaca dari HP.',
    intro:
      'Ubah satuan ukuran dengan cepat dan tepat, misalnya dari meter ke kaki, kilogram ke pon, atau Celsius ke Fahrenheit.',
    about: [
      'Unit Converter berguna saat belanja online dari luar negeri, mengerjakan tugas sekolah, atau membaca resep dan spesifikasi produk yang memakai satuan berbeda.',
      'Konversi suhu memakai rumus khusus (bukan sekadar perkalian), sehingga hasilnya tetap akurat untuk Celsius, Fahrenheit, dan Kelvin.',
    ],
  },
  {
    id: 'lifestyle',
    slug: '/lifestyle',
    name: 'Lifestyle & Productivity',
    shortName: 'Gaya Hidup',
    icon: Coffee,
    summary: 'Umur, tanggal, countdown, BBM, listrik, dan cat.',
    seoTitle: 'Tools Lifestyle & Produktivitas Online',
    seoDescription:
      'Tools gaya hidup dan produktivitas: kalkulator umur, selisih tanggal, countdown, konsumsi BBM, biaya listrik, kebutuhan cat, dan world clock.',
    intro:
      'Alat bantu untuk kebutuhan rumah dan aktivitas harian, seperti memperkirakan biaya listrik, kebutuhan cat dinding, atau konsumsi BBM kendaraan.',
    about: [
      'Kategori ini berisi tools praktis yang sering dibutuhkan tetapi jarang tersedia dalam satu tempat, dari menghitung umur secara tepat sampai melihat jam di berbagai kota dunia.',
      'Untuk perhitungan biaya listrik, tersedia tarif referensi rumah tangga PLN yang bisa berubah sewaktu-waktu, dan tarif juga bisa diisi sendiri agar sesuai dengan golongan listrik masing-masing.',
    ],
  },
]

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>

export function getCategory(id: CategoryId): Category {
  return CATEGORY_MAP[id]
}
