import type { ToolPageContent } from '@/tools/types'

export const finalScoreContent: ToolPageContent = {
  slug: 'kalkulator-nilai-akhir',
  seoTitle: 'Kalkulator Nilai Akhir: Hitung Nilai dari Tugas, UTS, UAS, dan Bobotnya',
  seoDescription:
    'Hitung nilai akhir dari komponen Tugas, UTS, UAS, praktikum, atau kehadiran beserta bobot persennya. Total bobot dicek otomatis harus tepat 100%.',
  intro:
    'Hitung nilai akhir dari beberapa komponen penilaian yang punya bobot berbeda, misalnya Tugas 30%, UTS 30%, dan UAS 40%. Cocok untuk siswa, mahasiswa, maupun guru dan dosen yang merekap nilai.',
  howTo: [
    'Isi nilai (0–100) dan bobot (%) untuk tiap komponen. Tiga komponen awal sudah diberi nama Tugas, UTS, dan UAS, dan namanya boleh diganti.',
    'Tekan Tambah Komponen untuk komponen lain seperti Praktikum atau Kehadiran (maksimal 15), atau ikon tempat sampah untuk menghapus.',
    'Perhatikan kotak Total bobot saat ini. Bobot semua komponen harus berjumlah tepat 100%.',
    'Tekan Hitung. Nilai akhir tampil besar, diikuti nilai huruf referensi dan kontribusi poin tiap komponen.',
    'Tekan Salin hasil untuk menyalin rincian nilai, atau Reset untuk mulai dari awal.',
  ],
  examples: [
    {
      title: 'Tugas, UTS, dan UAS',
      description: 'Tugas nilai 85 (bobot 30%), UTS nilai 78 (bobot 30%), UAS nilai 90 (bobot 40%).',
      rows: [
        { label: 'Tugas (85 × 30%)', value: '25,50' },
        { label: 'UTS (78 × 30%)', value: '23,40' },
        { label: 'UAS (90 × 40%)', value: '36,00' },
        { label: 'Nilai akhir', value: '84,90', strong: true },
        { label: 'Nilai huruf (referensi)', value: 'B' },
      ],
    },
    {
      title: 'Empat komponen dengan kehadiran',
      description: 'Kehadiran 100 (10%), Tugas 80 (20%), UTS 70 (30%), UAS 75 (40%).',
      rows: [
        { label: 'Kehadiran (100 × 10%)', value: '10,00' },
        { label: 'Tugas (80 × 20%)', value: '16,00' },
        { label: 'UTS (70 × 30%)', value: '21,00' },
        { label: 'UAS (75 × 40%)', value: '30,00' },
        { label: 'Nilai akhir', value: '77,00', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus nilai akhir berbobot',
    formula: ['Kontribusi komponen = Nilai × (Bobot ÷ 100)', 'Nilai Akhir = Σ Kontribusi semua komponen', 'Syarat: total bobot = 100%'],
    paragraphs: [
      'Setiap komponen menyumbang poin sesuai bobotnya. UAS dengan bobot 40% dan nilai 90 menyumbang 36 poin, sedangkan tugas dengan bobot 30% dan nilai 85 menyumbang 25,5 poin. Nilai akhir adalah jumlah semua poin tersebut.',
      'Total bobot wajib tepat 100%. Jika kurang atau lebih, kalkulator menampilkan selisihnya agar kamu bisa memperbaikinya. Bobot boleh desimal, misalnya 33,333% + 33,333% + 33,334%.',
      'Nilai huruf yang tampil memakai skala umum: A ≥ 85, B ≥ 70, C ≥ 55, D ≥ 40, dan E di bawah 40. Ini hanya referensi. Batas nilai huruf (dan KKM di sekolah) bisa berbeda di setiap sekolah atau kampus.',
      'Nilai akhir ditampilkan sampai 2 angka di belakang koma dan nilai huruf ditentukan dari angka yang tampil tersebut.',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana jika total bobot tidak 100%?',
      answer:
        'Kalkulator tidak akan menghitung dan menampilkan selisihnya, misalnya "kurang 10% dari 100%". Periksa lagi bobot dari silabus atau kontrak kuliah, lalu sesuaikan sampai totalnya tepat 100%.',
    },
    {
      question: 'Bisakah saya menghitung nilai UAS minimal yang dibutuhkan?',
      answer:
        'Belum ada mode khusus. Kamu bisa mencoba beberapa nilai UAS dan melihat nilai akhirnya. Setelah Hitung ditekan sekali, hasil langsung berubah saat nilai diganti.',
    },
    {
      question: 'Apakah skala nilai huruf di sini berlaku di sekolah saya?',
      answer:
        'Belum tentu. Skala A ≥ 85 sampai E < 40 adalah contoh umum. Setiap sekolah dan kampus bisa memakai batas sendiri. Untuk skala plus/minus seperti A- dan B+, gunakan Kalkulator Konversi Nilai.',
    },
    {
      question: 'Apakah nilai boleh desimal?',
      answer: 'Boleh. Nilai 0 sampai 100 dengan maksimal 2 angka di belakang koma, dan bobot maksimal 3 angka di belakang koma.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-konversi-nilai', 'kalkulator-rata-rata', 'kalkulator-persentase-nilai', 'kalkulator-ips'],
}
