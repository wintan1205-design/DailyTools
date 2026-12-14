import type { ToolPageContent } from '@/tools/types'

export const worldClockContent: ToolPageContent = {
  slug: 'world-clock',
  seoTitle: 'World Clock: Jam Dunia WIB, WITA, WIT dan Kota Dunia Real-time',
  seoDescription:
    'Lihat jam sekarang di WIB, WITA, WIT, Makkah, Tokyo, London, New York, dan kota lain secara real-time, plus konverter jam antar zona waktu.',
  intro:
    'Pantau jam saat ini di tiga zona waktu Indonesia dan kota-kota dunia populer, lengkap dengan selisih jam dari WIB. Gunakan konverter jam untuk menjadwalkan rapat online, telepon keluarga di luar negeri, atau umrah.',
  howTo: [
    'Lihat kartu jam. Setiap kartu menampilkan jam, tanggal, label Hari ini / Kemarin / Besok, dan selisih dari WIB. Jam diperbarui setiap detik.',
    'Ketik di kolom pencarian untuk menyaring kota, negara, atau singkatan seperti WITA.',
    'Di Konverter jam cepat, pilih Zona asal dan Zona tujuan, lalu pilih tanggal dan jam di zona asal.',
    'Tekan Konversi untuk melihat jam yang sama di zona tujuan. Salin hasil atau Bagikan untuk mengirim jadwalnya.',
  ],
  examples: [
    {
      title: 'Rapat pukul 09.00 WIB',
      description: 'Jam yang sama di zona waktu Indonesia lainnya.',
      rows: [
        { label: 'Makassar (WITA, +1 jam dari WIB)', value: '10.00' },
        { label: 'Jayapura (WIT, +2 jam dari WIB)', value: '11.00', strong: true },
      ],
    },
    {
      title: 'Pukul 19.00 WIB, Senin 14 Desember 2026',
      description: 'Di bulan Desember Eropa memakai waktu standar (bukan musim panas).',
      rows: [
        { label: 'Makkah (−4 jam dari WIB)', value: '15.00, Senin' },
        { label: 'London (−7 jam dari WIB)', value: '12.00, Senin' },
        { label: 'Tokyo (+2 jam dari WIB)', value: '21.00, Senin' },
        { label: 'New York (−12 jam dari WIB)', value: '07.00, Senin', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja jam dunia',
    formula: [
      'Jam di kota tujuan = Jam di zona asal + selisih zona waktu',
      'Selisih dari WIB = Selisih kota terhadap UTC − 7 jam',
    ],
    paragraphs: [
      'Semua jam dihitung langsung di browser memakai data zona waktu internasional (IANA) yang ada di perangkatmu, tanpa mengambil data dari internet. Karena itu jam tetap jalan cepat dan ringan di HP.',
      'Beberapa negara memakai waktu musim panas (DST), misalnya Inggris, Prancis, Amerika Serikat, dan Australia. Selisihnya terhadap WIB bisa berubah 1 jam tergantung musim, dan perubahan ini sudah diperhitungkan otomatis, termasuk di konverter jam untuk tanggal yang kamu pilih.',
      'Indonesia tidak memakai DST: WIB = UTC+7, WITA = UTC+8, dan WIT = UTC+9 sepanjang tahun.',
    ],
    table: {
      caption: 'Zona waktu Indonesia',
      headers: ['Zona', 'Selisih UTC', 'Contoh wilayah'],
      rows: [
        ['WIB', 'UTC+7', 'Sumatra, Jawa, Kalimantan Barat & Tengah'],
        ['WITA', 'UTC+8', 'Bali, NTB, NTT, Sulawesi, Kalimantan Selatan, Timur & Utara'],
        ['WIT', 'UTC+9', 'Maluku, Papua'],
      ],
    },
  },
  faqs: [
    {
      question: 'Apakah jam ini akurat?',
      answer: 'Jam mengikuti waktu di perangkatmu. Selama jam HP atau komputer sudah otomatis (sinkron dengan jaringan), hasilnya akurat.',
    },
    {
      question: 'Apa arti label Hari ini, Kemarin, dan Besok?',
      answer:
        'Label itu membandingkan tanggal di kota tersebut dengan tanggal di perangkatmu. Misalnya pagi hari di Jakarta, New York masih "Kemarin" malam.',
    },
    {
      question: 'Apakah waktu musim panas (DST) sudah diperhitungkan?',
      answer:
        'Ya. Selisih London, Paris, New York, dan Sydney otomatis berubah saat DST dimulai atau berakhir, termasuk di konverter jam sesuai tanggal yang dipilih.',
    },
    {
      question: 'Berapa selisih waktu Makkah dengan WIB?',
      answer: 'Makkah memakai UTC+3 sepanjang tahun, jadi 4 jam lebih lambat dari WIB. Pukul 12.00 WIB sama dengan pukul 08.00 di Makkah.',
    },
    {
      question: 'Kenapa kota yang saya cari tidak ada?',
      answer: 'Saat ini tersedia 12 kota dan zona populer. Gunakan kota terdekat dengan zona waktu yang sama, misalnya Singapura untuk Kuala Lumpur.',
    },
  ],
  related: ['countdown', 'date-calculator', 'kalkulator-umur', 'konversi-kecepatan'],
}
