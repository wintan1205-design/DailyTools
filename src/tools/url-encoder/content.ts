import type { ToolPageContent } from '@/tools/types'

export const urlEncoderContent: ToolPageContent = {
  slug: 'url-encoder',
  seoTitle: 'URL Encoder & Decoder Online: Encode dan Decode Teks untuk URL',
  seoDescription:
    'Encode teks agar aman dipakai di URL atau decode URL berisi %20 dan kode lain kembali ke teks asli. Mendukung emoji dan huruf beraksen. Gratis, langsung di browser.',
  intro:
    'Ubah teks menjadi format yang aman dipakai di alamat URL, misalnya spasi menjadi %20, atau kembalikan URL yang penuh kode % menjadi teks yang mudah dibaca. Cocok untuk membuat link WhatsApp dengan pesan otomatis atau membaca parameter link.',
  howTo: [
    'Pilih mode Encode URL (teks ke kode %) atau Decode URL (kode % ke teks).',
    'Ketik atau tempel teks atau URL di kolom yang tersedia.',
    'Tekan Konversi. Hasil dan jumlah karakter awal serta akhir muncul di bagian Hasil.',
    'Ganti mode atau ubah teks kapan saja, hasil langsung diperbarui.',
    'Tekan Salin hasil untuk menyalin seluruh hasil.',
  ],
  examples: [
    {
      title: 'Encode teks',
      description: 'Input: "Halo Dunia & UMKM!"',
      rows: [
        { label: 'Spasi → %20, & → %26', value: '! tidak diubah' },
        { label: 'Hasil', value: 'Halo%20Dunia%20%26%20UMKM!', strong: true, code: true },
      ],
    },
    {
      title: 'Decode teks',
      description: 'Input: "Halo%20Dunia%20%26%20UMKM!"',
      rows: [
        { label: '%20 → spasi, %26 → &', value: '3 spasi, 1 tanda &' },
        { label: 'Hasil', value: 'Halo Dunia & UMKM!', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja URL encoding',
    formula: [
      'Encode = encodeURIComponent(teks)',
      'Decode = decodeURIComponent(teks)',
      'Tidak diubah saat encode: A–Z a–z 0–9 - _ . ! ~ * \' ( )',
    ],
    table: {
      caption: 'Contoh karakter yang sering di-encode',
      headers: ['Karakter', 'Hasil encode'],
      rows: [
        ['Spasi', '%20'],
        ['&', '%26'],
        ['?', '%3F'],
        ['=', '%3D'],
        ['/', '%2F'],
        ['é', '%C3%A9'],
      ],
    },
    paragraphs: [
      'URL hanya boleh berisi sebagian kecil karakter. Karakter lain, seperti spasi, tanda &, atau huruf beraksen, diubah menjadi kode persen (%XX), yaitu nilai byte UTF-8 dalam heksadesimal. Emoji 😀 misalnya menjadi %F0%9F%98%80.',
      'Mode Encode memakai encodeURIComponent, yang juga mengubah tanda / ? & = dan #. Cara ini tepat untuk mengisi satu bagian URL, misalnya teks pesan di link WhatsApp (https://wa.me/628xxx?text=...).',
      'Mode Decode mengembalikan setiap kode %XX ke karakter aslinya. Jika ada kode yang rusak, misalnya %ZZ atau kode emoji yang terpotong, tools ini menunjukkan pesan kesalahan tanpa membuat halaman error. Tanda + tidak diubah menjadi spasi.',
    ],
  },
  faqs: [
    {
      question: 'Kenapa spasi berubah menjadi %20?',
      answer:
        'Spasi tidak boleh ada di URL. Kode %20 adalah nilai heksadesimal dari karakter spasi (32), sehingga browser dan server tetap tahu bahwa di situ ada spasi.',
    },
    {
      question: 'Bagaimana membuat link WhatsApp dengan pesan otomatis?',
      answer:
        'Encode teks pesannya di sini, lalu tempel hasilnya setelah ?text= pada link https://wa.me/628xxxxxxxxxx?text=. Saat link dibuka, pesan sudah terisi di kolom chat.',
    },
    {
      question: 'Kenapa decode gagal dengan pesan tidak valid?',
      answer:
        'Setelah tanda % harus ada tepat 2 karakter heksadesimal (0–9, A–F), dan beberapa kode berurutan harus membentuk karakter yang utuh. Biasanya ini terjadi karena teks terpotong saat disalin, atau ada tanda % biasa yang belum di-encode menjadi %25.',
    },
    {
      question: 'Apakah tanda + dianggap spasi?',
      answer:
        'Tidak. Tools ini mengikuti decodeURIComponent, jadi tanda + tetap +. Pada formulir web lama, + kadang dipakai sebagai pengganti spasi; jika begitu, ganti + menjadi %20 sebelum decode.',
    },
  ],
  related: ['base64-converter', 'qr-code-generator', 'remove-extra-spaces', 'case-converter'],
}
