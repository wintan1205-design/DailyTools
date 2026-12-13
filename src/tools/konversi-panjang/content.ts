import type { ToolPageContent } from '@/tools/types'

export const lengthContent: ToolPageContent = {
  slug: 'konversi-panjang',
  seoTitle: 'Konversi Panjang Online: km, m, cm, mm, Inci, Kaki, Mil',
  seoDescription:
    'Ubah satuan panjang dengan cepat: kilometer, meter, sentimeter, milimeter, inci, kaki, yard, dan mil. Lengkap dengan tabel faktor konversi dan contoh.',
  intro:
    'Masukkan angka, pilih satuan asal dan satuan tujuan. Tool ini mengubah panjang metrik maupun imperial, misalnya inci ke sentimeter atau mil ke kilometer.',
  howTo: [
    'Isi Nilai panjang yang ingin diubah. Desimal boleh memakai koma, misalnya 2,5.',
    'Pilih Dari satuan, misalnya Inci (in), lalu pilih Ke satuan, misalnya Sentimeter (cm).',
    'Tekan Konversi. Hasil utama tampil besar, diikuti padanannya dalam satuan panjang populer lainnya.',
    'Tekan Tukar satuan untuk membalik arah konversi, Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk mulai lagi.',
  ],
  examples: [
    {
      title: 'Jarak 5 kilometer',
      description: 'Rute lari pagi sepanjang 5 km diubah ke meter.',
      rows: [
        { label: 'Rumus (5 × 1.000 ÷ 1)', value: '5 km' },
        { label: 'Hasil', value: '5.000 m', strong: true },
      ],
    },
    {
      title: 'Layar 10 inci',
      description: 'Ukuran 10 inci pada spesifikasi tablet diubah ke sentimeter.',
      rows: [
        { label: 'Rumus (10 × 0,0254 ÷ 0,01)', value: '10 in' },
        { label: 'Hasil', value: '25,4 cm', strong: true },
      ],
    },
    {
      title: 'Tinggi badan 6 kaki',
      description: 'Tinggi 6 kaki (6 ft) yang sering dipakai di film atau situs luar negeri.',
      rows: [
        { label: 'Rumus (6 × 0,3048 ÷ 0,01)', value: '6 ft' },
        { label: 'Hasil', value: '182,88 cm', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus dan tabel konversi panjang',
    formula: ['Hasil = Nilai × Faktor satuan asal ÷ Faktor satuan tujuan', 'Faktor = panjang 1 satuan dalam meter'],
    paragraphs: [
      'Setiap satuan diubah dulu ke meter, lalu dari meter ke satuan tujuan. Cara ini menjamin konversi bolak-balik selalu kembali ke angka awal.',
      'Satuan imperial memakai definisi internasional yang resmi dan persis: 1 inci = 2,54 cm, 1 kaki = 12 inci = 30,48 cm, 1 yard = 3 kaki = 91,44 cm, dan 1 mil = 1.609,344 m.',
      'Hasil ditampilkan sampai 8 angka di belakang koma tanpa nol berlebih. Untuk pecahan sangat kecil, misalnya mikrometer ke kilometer, angka penting tetap ditampilkan.',
    ],
    table: {
      caption: 'Faktor konversi (basis 1 meter)',
      headers: ['Satuan', 'Nilai dalam meter'],
      rows: [
        ['Kilometer (km)', '1.000 m'],
        ['Meter (m)', '1 m'],
        ['Sentimeter (cm)', '0,01 m'],
        ['Milimeter (mm)', '0,001 m'],
        ['Mikrometer (µm)', '0,000001 m'],
        ['Mil (mi)', '1.609,344 m'],
        ['Yard (yd)', '0,9144 m'],
        ['Kaki / Foot (ft)', '0,3048 m'],
        ['Inci / Inch (in)', '0,0254 m'],
      ],
    },
  },
  faqs: [
    {
      question: '1 inci berapa sentimeter?',
      answer:
        '1 inci sama dengan 2,54 cm persis. Jadi 10 inci = 25,4 cm. Sebaliknya, 1 cm kira-kira 0,3937 inci.',
    },
    {
      question: '1 kaki (feet) berapa meter?',
      answer:
        '1 kaki sama dengan 0,3048 meter atau 30,48 cm. Satu kaki terdiri dari 12 inci, dan 3 kaki sama dengan 1 yard.',
    },
    {
      question: '1 mil berapa kilometer?',
      answer:
        '1 mil darat internasional sama dengan 1,609344 km. Mil ini berbeda dengan mil laut (1,852 km) yang dipakai di pelayaran dan penerbangan.',
    },
    {
      question: 'Bagaimana cara mengetik angka desimal?',
      answer:
        'Pakai koma, misalnya 2,5. Titik juga dibaca sebagai desimal (2.5), kecuali jika diikuti tepat tiga angka seperti 1.000 yang dibaca sebagai seribu.',
    },
    {
      question: 'Kenapa nilai negatif ditolak?',
      answer:
        'Panjang atau jarak selalu bernilai nol atau lebih, jadi angka negatif tidak masuk akal untuk dikonversi. Batas atasnya 1 triliun.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua konversi dihitung langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['konversi-luas', 'konversi-kecepatan', 'konversi-volume', 'konversi-berat'],
}
