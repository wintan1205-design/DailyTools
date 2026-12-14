import type { ToolPageContent } from '@/tools/types'

export const fuelContent: ToolPageContent = {
  slug: 'kalkulator-konsumsi-bbm',
  seoTitle: 'Kalkulator BBM Online: Hitung Biaya Bensin dan Rasio km/Liter',
  seoDescription:
    'Hitung kebutuhan bensin dan biaya perjalanan dari jarak, konsumsi kendaraan, dan harga BBM, atau cek seberapa irit kendaraanmu dalam km per liter.',
  intro:
    'Mau mudik atau touring? Hitung berapa liter BBM dan berapa rupiah yang perlu disiapkan. Atau cek rasio km/liter kendaraanmu dari jarak yang ditempuh dan bensin yang terpakai.',
  howTo: [
    'Pilih mode. Biaya Perjalanan untuk memperkirakan kebutuhan BBM, Rasio km/L untuk mengukur keiritan kendaraan.',
    'Isi Jarak tempuh dalam km. Boleh desimal, misalnya 12,5.',
    'Mode Biaya Perjalanan: isi Konsumsi rata-rata kendaraan (km per liter). Mode Rasio: isi Jumlah BBM terpakai (liter).',
    'Harga BBM per liter otomatis Rp10.000. Ganti sesuai harga di SPBU, atau kosongkan jika tidak perlu menghitung biaya.',
    'Tekan Hitung, lalu Salin hasil atau Bagikan. Tekan Reset untuk menghitung ulang.',
  ],
  examples: [
    {
      title: 'Perjalanan 150 km, mobil 15 km/liter',
      description: 'Mode Biaya Perjalanan dengan harga BBM Rp10.000 per liter.',
      rows: [
        { label: 'Kebutuhan BBM (150 ÷ 15)', value: '10 liter' },
        { label: 'Total biaya (10 × 10.000)', value: 'Rp100.000', strong: true },
        { label: 'Biaya per km (100.000 ÷ 150)', value: 'Rp666,67/km (≈ Rp667)' },
      ],
    },
    {
      title: 'Cek keiritan: 320 km habis 25 liter',
      description: 'Mode Rasio km/L, dari isi penuh sampai isi penuh berikutnya, harga Rp10.000 per liter.',
      rows: [
        { label: 'Rasio efisiensi (320 ÷ 25)', value: '12,8 km/liter', strong: true },
        { label: 'Konsumsi per 100 km (25 ÷ 320 × 100)', value: '7,81 liter/100 km' },
        { label: 'Total biaya BBM (25 × 10.000)', value: 'Rp250.000' },
      ],
    },
  ],
  about: {
    title: 'Rumus konsumsi BBM',
    formula: [
      'Kebutuhan BBM (liter) = Jarak ÷ Konsumsi (km/liter)',
      'Total biaya = Kebutuhan BBM × Harga per liter',
      'Biaya per km = Total biaya ÷ Jarak',
      'Rasio (km/liter) = Jarak ÷ BBM terpakai',
      'Liter per 100 km = BBM terpakai ÷ Jarak × 100',
    ],
    paragraphs: [
      'Harga Rp10.000 per liter hanya isian awal agar cepat dicoba, bukan harga resmi. Harga BBM berbeda menurut jenis dan bisa berubah, jadi sesuaikan dengan harga di SPBU terdekat.',
      'Cara paling akurat mengukur rasio km/liter: isi tangki penuh, catat odometer, berkendara seperti biasa, lalu isi penuh lagi. Jarak dari odometer dan jumlah liter pengisian kedua dipakai di mode Rasio km/L.',
      'Konsumsi nyata dipengaruhi kemacetan, muatan, kecepatan, AC, tekanan ban, dan kondisi mesin, jadi siapkan sedikit cadangan biaya untuk perjalanan jauh.',
    ],
  },
  faqs: [
    {
      question: 'Berapa konsumsi BBM rata-rata kendaraan?',
      answer:
        'Berbeda tiap kendaraan. Lihat buku manual atau ukur sendiri dengan mode Rasio km/L agar hasil estimasi biaya perjalanan lebih tepat.',
    },
    {
      question: 'Apakah harga BBM di kalkulator ini harga resmi?',
      answer: 'Bukan. Rp10.000 hanya isian awal. Ganti dengan harga BBM yang kamu pakai saat ini di SPBU.',
    },
    {
      question: 'Apa bedanya km/liter dan liter/100 km?',
      answer:
        'Km/liter menunjukkan jarak untuk 1 liter (makin besar makin irit). Liter/100 km menunjukkan BBM untuk 100 km (makin kecil makin irit). Keduanya menggambarkan hal yang sama.',
    },
    {
      question: 'Bagaimana menghitung perjalanan pulang-pergi?',
      answer: 'Masukkan total jarak pergi dan pulang, misalnya 150 km sekali jalan menjadi 300 km.',
    },
    {
      question: 'Apakah biaya tol dan parkir sudah termasuk?',
      answer: 'Belum. Kalkulator ini hanya menghitung biaya BBM. Tambahkan biaya tol, parkir, dan makan secara terpisah.',
    },
  ],
  related: ['kalkulator-biaya-listrik', 'split-bill', 'konversi-kecepatan', 'konversi-panjang'],
}
