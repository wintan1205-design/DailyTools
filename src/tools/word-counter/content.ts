import type { ToolPageContent } from '@/tools/types'

export const wordCounterContent: ToolPageContent = {
  slug: 'word-counter',
  seoTitle: 'Word Counter Bahasa Indonesia: Hitung Jumlah Kata, Karakter, dan Kalimat',
  seoDescription:
    'Hitung jumlah kata, karakter dengan dan tanpa spasi, kalimat, paragraf, serta perkiraan waktu baca dan waktu bicara secara otomatis saat mengetik.',
  intro:
    'Ketik atau tempel teks untuk menghitung jumlah kata, karakter, kalimat, dan paragraf secara langsung. Ada juga perkiraan waktu baca dan waktu bicara, berguna untuk esai, tugas, caption, maupun naskah presentasi.',
  howTo: [
    'Ketik atau tempel teks di kolom Teks. Semua angka langsung dihitung saat kamu mengetik.',
    'Lihat jumlah kata di bagian Hasil, diikuti karakter, kalimat, paragraf, dan perkiraan waktu.',
    'Tekan Hitung jika ingin langsung melompat ke bagian hasil di HP.',
    'Tekan Salin hasil untuk menyalin ringkasan statistik (teksmu sendiri tidak ikut disalin).',
    'Tekan Reset untuk mengosongkan kolom teks.',
  ],
  examples: [
    {
      title: 'Dua kalimat pendek',
      description: 'Teks: "Belajar setiap hari membuat pemahaman semakin kuat. Konsistensi adalah kunci keberhasilan."',
      rows: [
        { label: 'Jumlah kata', value: '11', strong: true },
        { label: 'Karakter (dengan spasi)', value: '90' },
        { label: 'Karakter (tanpa spasi)', value: '80' },
        { label: 'Kalimat / paragraf', value: '2 / 1' },
        { label: 'Waktu baca (11 ÷ 200 × 60)', value: '4 detik' },
      ],
    },
    {
      title: 'Naskah presentasi 650 kata',
      description: 'Teks berisi 650 kata, dibacakan saat presentasi.',
      rows: [
        { label: 'Waktu baca (650 ÷ 200 × 60 = 195 detik)', value: '3 menit 15 detik' },
        { label: 'Waktu bicara (650 ÷ 130 × 60 = 300 detik)', value: '5 menit', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara Word Counter menghitung',
    formula: [
      'Kata = potongan teks yang dipisahkan spasi, tab, atau Enter',
      'Karakter tanpa spasi = semua karakter kecuali spasi, tab, dan Enter',
      'Waktu baca = jumlah kata ÷ 200 kata per menit',
      'Waktu bicara = jumlah kata ÷ 130 kata per menit',
    ],
    paragraphs: [
      'Kata dihitung dari potongan teks yang dipisahkan spasi. Kata berimbuhan atau kata ulang dengan tanda hubung seperti "anak-anak" dihitung satu kata, sedangkan angka dan simbol yang berdiri sendiri juga dihitung sebagai kata.',
      'Kalimat dihitung dari tanda titik, tanda seru, dan tanda tanya. Titik pada angka desimal seperti 3.5 tidak dianggap akhir kalimat. Paragraf dihitung dari setiap baris yang berisi teks.',
      'Waktu baca memakai kecepatan rata-rata 200 kata per menit dan waktu bicara 130 kata per menit. Kecepatan setiap orang berbeda, jadi anggap angka ini sebagai perkiraan, misalnya untuk menyesuaikan naskah presentasi 5 menit.',
      'Teks dibatasi 200.000 karakter agar tetap ringan di HP. Teksmu tidak dikirim ke mana pun dan tidak disimpan.',
    ],
  },
  faqs: [
    {
      question: 'Apakah teks saya disimpan atau dikirim ke server?',
      answer:
        'Tidak. Semua penghitungan dilakukan langsung di browser perangkatmu. Teks hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
    {
      question: 'Kenapa jumlah kata bisa berbeda dengan Microsoft Word atau Google Docs?',
      answer:
        'Setiap aplikasi punya aturan sedikit berbeda, misalnya untuk tanda hubung, garis miring, atau simbol. Perbedaannya biasanya hanya beberapa kata.',
    },
    {
      question: 'Berapa kata untuk presentasi 5 menit?',
      answer:
        'Dengan kecepatan bicara rata-rata 130 kata per menit, presentasi 5 menit kira-kira butuh 650 kata. Sesuaikan dengan gaya bicaramu.',
    },
    {
      question: 'Berapa batas maksimal teks?',
      answer:
        'Maksimal 200.000 karakter, kira-kira 25.000 sampai 30.000 kata. Jika lebih, akan muncul pesan dan hasil tidak dihitung sampai teks dikurangi.',
    },
    {
      question: 'Apakah emoji dihitung sebagai karakter?',
      answer:
        'Ya. Beberapa emoji dihitung sebagai 2 karakter karena cara komputer menyimpannya.',
    },
  ],
  related: ['character-counter', 'line-counter', 'remove-extra-spaces', 'case-converter'],
}
