import type { ToolPageContent } from '@/tools/types'

export const lineCounterContent: ToolPageContent = {
  slug: 'line-counter',
  seoTitle: 'Line Counter: Hitung Jumlah Baris, Baris Kosong, dan Baris Terpanjang',
  seoDescription:
    'Hitung total baris, baris berisi teks, baris kosong, panjang baris terpanjang, dan rata-rata karakter per baris dari teks atau daftar data secara otomatis.',
  intro:
    'Tempel teks, daftar nama, atau data per baris untuk langsung mengetahui jumlah barisnya. Line Counter juga memisahkan baris berisi teks dan baris kosong, serta menunjukkan baris terpanjang dan rata-rata panjang baris.',
  howTo: [
    'Tempel teks atau daftar di kolom Teks atau daftar. Hasil langsung dihitung saat kamu mengetik.',
    'Lihat Total baris di bagian Hasil, lalu rincian baris berisi teks dan baris kosong.',
    'Cek Baris terpanjang untuk mengetahui baris mana yang paling banyak karakternya.',
    'Tekan Salin hasil untuk menyalin ringkasan angka, atau Reset untuk mengosongkan kolom.',
  ],
  examples: [
    {
      title: 'Tiga baris dengan satu baris kosong',
      description: 'Baris 1: "Baris satu", baris 2: kosong, baris 3: "Baris ketiga"',
      rows: [
        { label: 'Total baris', value: '3', strong: true },
        { label: 'Baris berisi teks', value: '2' },
        { label: 'Baris kosong', value: '1' },
        { label: 'Baris terpanjang ("Baris ketiga")', value: '12 karakter' },
        { label: 'Rata-rata ((10 + 0 + 12) ÷ 3)', value: '7,3' },
      ],
    },
    {
      title: 'Daftar absen kelas',
      description: 'Daftar 32 nama siswa, satu nama per baris, dengan 2 baris kosong sebagai pemisah kelompok.',
      rows: [
        { label: 'Total baris', value: '34', strong: true },
        { label: 'Baris berisi teks (jumlah siswa)', value: '32' },
        { label: 'Baris kosong', value: '2' },
      ],
    },
  ],
  about: {
    title: 'Cara Line Counter menghitung',
    formula: [
      'Total baris = jumlah Enter + 1 (teks kosong = 0 baris)',
      'Baris kosong = baris tanpa isi atau hanya berisi spasi/tab',
      'Baris berisi teks = Total baris − Baris kosong',
      'Rata-rata = total karakter semua baris ÷ Total baris (dibulatkan 1 desimal)',
    ],
    paragraphs: [
      'Baris dipisahkan oleh Enter. Semua jenis Enter dikenali, baik dari iPhone, Android, Windows, maupun Mac, jadi hasilnya sama di perangkat mana pun.',
      'Jika teks diakhiri Enter, baris kosong di paling bawah ikut dihitung sebagai satu baris. Ini sesuai dengan yang terlihat di kolom teks: kursor berada di baris baru yang masih kosong.',
      'Panjang baris dihitung dalam karakter tanpa karakter Enter. Emoji dihitung 1 karakter. Teks dibatasi 200.000 karakter dan tidak dikirim ke mana pun.',
    ],
  },
  faqs: [
    {
      question: 'Apakah baris yang hanya berisi spasi dihitung sebagai baris kosong?',
      answer: 'Ya. Baris yang hanya berisi spasi atau tab terlihat kosong, jadi dihitung sebagai baris kosong.',
    },
    {
      question: 'Kenapa total baris lebih satu dari yang saya kira?',
      answer:
        'Biasanya karena ada Enter di akhir teks, sehingga ada satu baris kosong di paling bawah. Lihat angka Baris berisi teks untuk jumlah data yang sebenarnya.',
    },
    {
      question: 'Bisakah dipakai untuk menghitung jumlah data di Excel?',
      answer:
        'Bisa. Salin satu kolom dari Excel atau Google Sheets lalu tempel di sini. Setiap sel menjadi satu baris, dan sel kosong dihitung sebagai baris kosong.',
    },
    {
      question: 'Apakah teks saya disimpan?',
      answer: 'Tidak. Penghitungan dilakukan langsung di browser perangkatmu dan teks hilang saat halaman ditutup.',
    },
  ],
  related: ['remove-duplicate-lines', 'character-counter', 'word-counter', 'remove-extra-spaces'],
}
