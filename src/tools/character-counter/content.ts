import type { ToolPageContent } from '@/tools/types'

export const characterCounterContent: ToolPageContent = {
  slug: 'character-counter',
  seoTitle: 'Character Counter: Hitung Jumlah Karakter, Huruf, Angka, dan Spasi Online',
  seoDescription:
    'Hitung total karakter dengan dan tanpa spasi, jumlah huruf, angka, spasi, kata, dan baris secara otomatis. Cocok untuk caption, bio, dan judul SEO.',
  intro:
    'Ketik atau tempel teks untuk melihat rincian karakternya secara langsung: total karakter, karakter tanpa spasi, huruf, angka, spasi, kata, dan baris. Berguna untuk mengecek batas karakter caption media sosial, bio, SMS, atau judul dan deskripsi SEO.',
  howTo: [
    'Ketik atau tempel teks di kolom Teks. Semua angka langsung dihitung saat kamu mengetik.',
    'Lihat total karakter di bagian Hasil, diikuti rincian huruf, angka, spasi, kata, dan baris.',
    'Tekan Hitung jika ingin langsung melompat ke bagian hasil di HP.',
    'Tekan Salin hasil untuk menyalin ringkasan angka (teksmu sendiri tidak ikut disalin).',
    'Tekan Reset untuk mengosongkan kolom teks.',
  ],
  examples: [
    {
      title: 'Nama brand dan tahun',
      description: 'Teks: "DailyToolsID 2026"',
      rows: [
        { label: 'Total karakter (dengan spasi)', value: '17', strong: true },
        { label: 'Karakter tanpa spasi', value: '16' },
        { label: 'Huruf (D-a-i-l-y-T-o-o-l-s-I-D)', value: '12' },
        { label: 'Angka (2-0-2-6)', value: '4' },
        { label: 'Spasi', value: '1' },
        { label: 'Kata / baris', value: '2 / 1' },
      ],
    },
    {
      title: 'Caption dengan emoji dan tanda baca',
      description: 'Teks: "Promo 12.12 🎉 Diskon 50%!"',
      rows: [
        { label: 'Total karakter (dengan spasi)', value: '25', strong: true },
        { label: 'Huruf', value: '11' },
        { label: 'Angka', value: '6' },
        { label: 'Spasi', value: '4' },
        { label: 'Karakter lain (titik, 🎉, %, !)', value: '25 − 11 − 6 − 4 = 4' },
      ],
    },
  ],
  about: {
    title: 'Cara Character Counter menghitung',
    formula: [
      'Total karakter = semua karakter, termasuk spasi dan Enter',
      'Karakter tanpa spasi = total karakter − spasi/whitespace',
      'Huruf = karakter huruf (a–z, A–Z, dan huruf beraksen seperti é)',
      'Angka = karakter angka (0–9)',
      'Spasi & whitespace = spasi, tab, dan Enter',
    ],
    paragraphs: [
      'Setiap emoji dihitung sebagai 1 karakter, sama seperti yang terlihat di layar. Ini berbeda dengan sebagian aplikasi lama yang menghitung emoji sebagai 2 karakter karena cara komputer menyimpannya.',
      'Selain huruf, angka, dan spasi, ada karakter lain seperti tanda baca (. , ! ?), simbol (% @ #), dan emoji. Karakter ini tetap masuk ke total karakter dan karakter tanpa spasi.',
      'Kata dihitung dari potongan teks yang dipisahkan spasi, dan baris dihitung dari jumlah Enter ditambah satu. Teks dibatasi 200.000 karakter agar tetap ringan di HP. Teksmu tidak dikirim ke mana pun dan tidak disimpan.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda Character Counter dengan Word Counter?',
      answer:
        'Character Counter fokus pada rincian karakter: huruf, angka, spasi, dan karakter lain. Word Counter fokus pada jumlah kata, kalimat, paragraf, dan perkiraan waktu baca.',
    },
    {
      question: 'Apakah spasi dihitung sebagai karakter?',
      answer:
        'Ya, pada Total karakter (dengan spasi). Jika batas yang kamu cek tidak menghitung spasi, lihat angka Karakter tanpa spasi.',
    },
    {
      question: 'Kenapa hasilnya berbeda dengan aplikasi lain untuk teks yang berisi emoji?',
      answer:
        'Di sini setiap emoji dihitung 1 karakter. Beberapa aplikasi menghitung emoji sebagai 2 karakter atau lebih. Emoji gabungan, misalnya emoji keluarga atau bendera, bisa terdiri dari beberapa karakter sekaligus.',
    },
    {
      question: 'Apakah teks saya disimpan?',
      answer:
        'Tidak. Semua penghitungan dilakukan langsung di browser perangkatmu. Teks hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
    {
      question: 'Berapa batas maksimal teks?',
      answer: 'Maksimal 200.000 karakter. Jika lebih, akan muncul pesan dan hasil tidak dihitung sampai teks dikurangi.',
    },
  ],
  related: ['word-counter', 'line-counter', 'remove-extra-spaces', 'case-converter'],
}
