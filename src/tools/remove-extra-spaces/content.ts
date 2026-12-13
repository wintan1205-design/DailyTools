import type { ToolPageContent } from '@/tools/types'

export const removeExtraSpacesContent: ToolPageContent = {
  slug: 'remove-extra-spaces',
  seoTitle: 'Remove Extra Spaces: Hapus Spasi Ganda dan Baris Kosong Berlebih Online',
  seoDescription:
    'Rapikan teks berantakan: hapus spasi ganda, tab berlebih, dan baris kosong bertumpuk, atau hapus semua spasi. Cocok untuk teks hasil salin dari PDF.',
  intro:
    'Teks hasil salin dari PDF, website, atau chat sering penuh spasi ganda dan baris kosong bertumpuk. Tempel teksnya, pilih mode, lalu tekan Rapikan untuk mendapatkan teks yang bersih dan siap dipakai.',
  howTo: [
    'Tempel teks yang spasinya berantakan di kolom Teks.',
    'Pilih mode: Rapikan Spasi & Baris (bawaan) atau Hapus Semua Spasi.',
    'Tekan Rapikan. Teks hasil dan jumlah karakter yang dihapus muncul di bagian Hasil.',
    'Tekan Salin hasil untuk menyalin seluruh teks hasil.',
  ],
  examples: [
    {
      title: 'Rapikan Spasi & Baris',
      description: 'Input: "  Halo    dunia   ini  " (spasi berlebih di awal, tengah, dan akhir)',
      rows: [
        { label: 'Hasil', value: 'Halo dunia ini', strong: true },
        { label: 'Karakter awal', value: '23' },
        { label: 'Karakter akhir', value: '14' },
        { label: 'Karakter dihapus (23 − 14)', value: '9' },
      ],
    },
    {
      title: 'Hapus Semua Spasi',
      description: 'Input: "0812 3456 7890" (nomor HP dengan spasi)',
      rows: [
        { label: 'Hasil', value: '081234567890', strong: true },
        { label: 'Karakter awal / akhir', value: '14 / 12' },
        { label: 'Karakter dihapus', value: '2' },
      ],
    },
  ],
  about: {
    title: 'Apa yang dilakukan setiap mode',
    formula: [
      'Rapikan: spasi/tab di awal dan akhir baris dihapus',
      'Rapikan: spasi/tab berurutan di tengah menjadi satu spasi',
      'Rapikan: baris kosong bertumpuk menjadi maksimal satu baris kosong',
      'Hapus Semua Spasi: semua spasi, tab, dan Enter dihapus',
      'Karakter dihapus = Karakter awal − Karakter akhir',
    ],
    paragraphs: [
      'Mode Rapikan Spasi & Baris mempertahankan susunan paragraf. Baris tetap terpisah, dan satu baris kosong di antara paragraf dipertahankan. Hanya baris kosong yang bertumpuk (dua atau lebih) yang diringkas menjadi satu, serta baris kosong di awal dan akhir teks dihapus.',
      'Mode Hapus Semua Spasi menghapus setiap spasi, tab, dan Enter sehingga teks menjadi satu baris rapat. Cocok untuk nomor HP, nomor rekening, kode voucher, atau kode yang tidak boleh mengandung spasi.',
      'Spasi khusus yang tidak terlihat, seperti spasi tak terputus dari website atau Word, ikut dibersihkan. Huruf, angka, dan tanda baca tidak diubah sama sekali.',
    ],
  },
  faqs: [
    {
      question: 'Apakah paragraf saya akan tergabung menjadi satu?',
      answer:
        'Tidak pada mode Rapikan Spasi & Baris. Paragraf tetap terpisah dengan satu baris kosong. Hanya mode Hapus Semua Spasi yang membuat teks menjadi satu baris rapat.',
    },
    {
      question: 'Kenapa teks dari PDF banyak spasinya?',
      answer:
        'PDF menyimpan posisi setiap kata, jadi saat disalin sering muncul spasi ganda, tab, atau Enter di tengah kalimat. Mode Rapikan Spasi & Baris membersihkan spasi dan baris kosongnya.',
    },
    {
      question: 'Apakah tanda baca atau huruf ikut berubah?',
      answer: 'Tidak. Yang dihapus hanya spasi, tab, dan baris kosong. Huruf, angka, tanda baca, dan emoji tetap sama.',
    },
    {
      question: 'Apakah teks saya disimpan?',
      answer: 'Tidak. Semua proses dilakukan di browser perangkatmu dan teks tidak dikirim ke mana pun.',
    },
  ],
  related: ['remove-duplicate-lines', 'case-converter', 'character-counter', 'line-counter'],
}
