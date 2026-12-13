import type { ToolPageContent } from '@/tools/types'

export const removeDuplicateLinesContent: ToolPageContent = {
  slug: 'remove-duplicate-lines',
  seoTitle: 'Remove Duplicate Lines: Hapus Baris Duplikat dari Daftar Teks Online',
  seoDescription:
    'Hapus baris yang sama dari daftar nama, email, atau data secara otomatis. Urutan tetap terjaga, ada opsi abaikan huruf besar/kecil dan hapus baris kosong.',
  intro:
    'Punya daftar nama, nomor, email, atau kata kunci yang banyak kembarnya? Tempel daftarnya, tekan Bersihkan, dan dapatkan daftar bersih berisi baris unik saja. Urutan asli tetap dipertahankan.',
  howTo: [
    'Tempel daftar di kolom teks, satu data per baris.',
    'Centang opsi jika perlu: abaikan huruf besar/kecil, pangkas spasi, atau hapus baris kosong.',
    'Tekan Bersihkan. Daftar bersih dan jumlah baris yang dihapus muncul di bagian Hasil.',
    'Ubah opsi kapan saja, hasil langsung diperbarui.',
    'Tekan Salin hasil untuk menyalin seluruh daftar bersih.',
  ],
  examples: [
    {
      title: 'Daftar buah',
      description: 'Input 4 baris: Apel, Jeruk, Apel, Mangga (opsi bawaan)',
      rows: [
        { label: 'Teks hasil', value: 'Apel, Jeruk, Mangga', strong: true },
        { label: 'Jumlah baris awal', value: '4' },
        { label: 'Jumlah baris akhir (unik)', value: '3' },
        { label: 'Baris duplikat dihapus', value: '1' },
      ],
    },
    {
      title: 'Daftar nama dengan penulisan berbeda',
      description: 'Input 5 baris: Budi, budi, " Siti", Siti, (kosong). Ketiga opsi dicentang.',
      rows: [
        { label: 'Teks hasil', value: 'Budi, Siti', strong: true },
        { label: 'Jumlah baris awal', value: '5' },
        { label: 'Baris duplikat dihapus', value: '2' },
        { label: 'Baris kosong dihapus', value: '1' },
      ],
    },
  ],
  about: {
    title: 'Cara kerja penghapusan baris duplikat',
    formula: [
      'Baris dibaca dari atas ke bawah',
      'Baris yang sudah pernah muncul dibuang, kemunculan pertama dipertahankan',
      'Baris awal = baris akhir + duplikat dihapus + baris kosong dihapus',
    ],
    paragraphs: [
      'Secara bawaan, perbandingan dilakukan persis huruf demi huruf. "Apel" dan "apel" dianggap berbeda, begitu juga "Apel" dan "Apel " (dengan spasi di akhir). Centang opsi Abaikan huruf besar/kecil atau Pangkas spasi agar keduanya dianggap sama.',
      'Saat Pangkas spasi aktif, spasi di awal dan akhir setiap baris juga dihapus dari teks hasil. Saat Hapus baris kosong aktif, semua baris kosong dan baris yang hanya berisi spasi dibuang dan jumlahnya ditampilkan terpisah.',
      'Jika opsi Hapus baris kosong tidak dicentang, baris kosong diperlakukan seperti baris biasa: baris kosong pertama dipertahankan dan baris kosong berikutnya dihapus sebagai duplikat.',
    ],
  },
  faqs: [
    {
      question: 'Apakah urutan daftar berubah?',
      answer: 'Tidak. Urutan tetap sama seperti aslinya. Yang dibuang hanya baris yang sudah pernah muncul sebelumnya.',
    },
    {
      question: 'Kenapa "Apel" dan "apel" tidak dianggap sama?',
      answer:
        'Secara bawaan huruf besar dan kecil dibedakan. Centang opsi Abaikan huruf besar/kecil agar keduanya dianggap sama. Yang dipertahankan adalah penulisan yang muncul pertama.',
    },
    {
      question: 'Bisakah dipakai untuk data dari Excel?',
      answer:
        'Bisa. Salin satu kolom dari Excel atau Google Sheets, tempel di sini, lalu tempel kembali hasilnya ke kolom baru.',
    },
    {
      question: 'Apakah data saya aman?',
      answer: 'Aman. Semua proses dilakukan di browser perangkatmu. Daftar tidak dikirim ke server dan tidak disimpan.',
    },
  ],
  related: ['line-counter', 'remove-extra-spaces', 'case-converter', 'text-reverser'],
}
