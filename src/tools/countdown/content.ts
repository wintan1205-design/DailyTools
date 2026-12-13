import type { ToolPageContent } from '@/tools/types'

export const countdownContent: ToolPageContent = {
  slug: 'countdown',
  seoTitle: 'Countdown Online: Hitung Mundur Hari, Jam, Menit, Detik',
  seoDescription:
    'Buat hitung mundur real-time menuju acara penting: pernikahan, ujian, lebaran, atau ulang tahun. Tampil dalam hari, jam, menit, dan detik. Gratis.',
  intro:
    'Tulis nama acara, pilih tanggal dan jamnya, lalu tekan Mulai. Sisa waktu langsung berjalan mundur setiap detik selama halaman ini terbuka.',
  howTo: [
    'Isi Nama acara jika ingin, misalnya "Ujian Akhir" atau "Hari Pernikahan". Boleh dikosongkan.',
    'Pilih Tanggal acara dan Jam acara. Jam bawaan 00:00 artinya awal hari tersebut.',
    'Tekan Mulai. Kotak Hari, Jam, Menit, dan Detik akan berkurang setiap detik.',
    'Tekan Salin hasil atau Bagikan untuk mengirim sisa waktunya ke teman. Tekan Reset untuk menghentikan hitung mundur.',
  ],
  examples: [
    {
      title: 'Acara 2 hari 5 jam lagi',
      description: 'Misalnya sekarang Senin pukul 07.00 dan acara dimulai Rabu pukul 12.00.',
      rows: [
        { label: 'Hari', value: '2' },
        { label: 'Jam', value: '05' },
        { label: 'Menit', value: '00' },
        { label: 'Detik', value: '00', strong: true },
      ],
    },
    {
      title: 'Acara yang sudah lewat',
      description: 'Target Jumat, 25 Desember 2026 pukul 00.00, dibuka pada 26 Desember 2026 pukul 08.30.',
      rows: [
        { label: 'Status', value: 'Sudah lewat' },
        { label: 'Sudah berlalu', value: '1 hari 8 jam 30 menit', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja hitung mundur',
    formula: [
      'Sisa waktu = waktu acara − waktu sekarang',
      'Hari = sisa detik ÷ 86.400',
      'Jam = sisa setelah hari ÷ 3.600',
      'Menit = sisa setelah jam ÷ 60, Detik = sisanya',
    ],
    paragraphs: [
      'Waktu sekarang diambil dari jam perangkatmu dan diperbarui setiap detik. Jika jam di HP tidak tepat, hasil hitung mundur juga ikut bergeser.',
      'Tanggal dan jam acara mengikuti zona waktu perangkatmu. Jika acaranya di kota lain dengan zona berbeda (misalnya WITA atau WIT), ubah dulu jamnya dengan World Clock.',
      'Jika waktu acara sudah lewat, kalkulator tidak menampilkan angka minus. Kotak angka berganti menunjukkan berapa lama waktu yang sudah berlalu sejak acara.',
    ],
  },
  faqs: [
    {
      question: 'Apakah hitung mundur tetap berjalan jika halaman ditutup?',
      answer:
        'Tidak. Hitung mundur hanya berjalan saat halaman terbuka dan tidak disimpan. Saat dibuka lagi, isi kembali tanggal acaranya; sisa waktu tetap dihitung tepat dari jam perangkat.',
    },
    {
      question: 'Zona waktu apa yang dipakai?',
      answer: 'Zona waktu perangkatmu, misalnya WIB jika HP-mu diatur ke Jakarta. Untuk acara di zona lain, sesuaikan jamnya terlebih dahulu.',
    },
    {
      question: 'Bagaimana jika tanggal acara sudah lewat?',
      answer: 'Status berubah menjadi "Sudah lewat" dan kotak angka menunjukkan lama waktu sejak acara, bukan angka minus.',
    },
    {
      question: 'Apakah nama acara wajib diisi?',
      answer: 'Tidak. Jika dikosongkan, dipakai nama "Acara Target". Nama acara maksimal 60 karakter.',
    },
    {
      question: 'Apakah countdown ini membuat HP boros baterai?',
      answer:
        'Tidak. Hanya satu pembaruan ringan per detik, dan timer otomatis berhenti saat kamu menekan Reset atau meninggalkan halaman.',
    },
  ],
  related: ['date-calculator', 'kalkulator-umur', 'world-clock', 'kalkulator-tabungan'],
}
