import type { ToolPageContent } from '@/tools/types'

export const priceIncreaseContent: ToolPageContent = {
  slug: 'kalkulator-kenaikan-harga',
  seoTitle: 'Kalkulator Kenaikan Harga Online: Hitung Harga Baru dari Persen Naik',
  seoDescription:
    'Hitung harga baru dan nominal kenaikan dari harga lama dan persentase kenaikan. Cocok untuk menyesuaikan harga jual atau memperkirakan harga naik.',
  intro:
    'Masukkan harga awal dan persentase kenaikan. Kalkulator ini menghitung berapa rupiah harga bertambah dan berapa harga barunya.',
  howTo: [
    'Isi Harga awal atau harga lama dalam Rupiah.',
    'Isi Persentase kenaikan harga, atau ketuk pilihan cepat seperti 10% atau 15%.',
    'Tekan Hitung. Harga baru tampil besar, diikuti nominal kenaikannya.',
    'Tekan Salin hasil atau Bagikan untuk mengirim rinciannya, atau Reset untuk menghitung barang lain.',
  ],
  examples: [
    {
      title: 'Harga naik 15%',
      description: 'Barang seharga Rp50.000 naik 15%.',
      rows: [
        { label: 'Nominal kenaikan (50.000 × 15 ÷ 100)', value: 'Rp7.500' },
        { label: 'Harga baru (50.000 + 7.500)', value: 'Rp57.500', strong: true },
      ],
    },
    {
      title: 'Menyesuaikan harga jual 8%',
      description: 'Pemilik warung menaikkan harga produk Rp12.500 sebesar 8% karena bahan baku naik.',
      rows: [
        { label: 'Nominal kenaikan (12.500 × 8 ÷ 100)', value: 'Rp1.000' },
        { label: 'Harga baru (12.500 + 1.000)', value: 'Rp13.500', strong: true },
      ],
    },
    {
      title: 'Sewa naik 7,5%',
      description: 'Biaya sewa Rp2.000.000 per bulan naik 7,5% tahun depan.',
      rows: [
        { label: 'Nominal kenaikan (2.000.000 × 7,5 ÷ 100)', value: 'Rp150.000' },
        { label: 'Harga baru (2.000.000 + 150.000)', value: 'Rp2.150.000', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung kenaikan harga',
    formula: ['Nominal kenaikan = Harga awal × Persentase kenaikan ÷ 100', 'Harga baru = Harga awal + Nominal kenaikan'],
    paragraphs: [
      'Tool ini menghitung harga baru dari persentase kenaikan yang sudah kamu tentukan. Kenaikan 100% berarti harga menjadi dua kali lipat.',
      'Ini berbeda dengan Kalkulator Persentase. Jika kamu sudah tahu harga lama dan harga baru lalu ingin tahu naik berapa persen, gunakan mode perubahan persentase di Kalkulator Persentase.',
      'Persentase kenaikan bisa 0,01% sampai 10.000%. Harga baru dibatasi sampai Rp100 triliun agar hasil sampai sen tetap akurat.',
    ],
  },
  faqs: [
    {
      question: 'Apa bedanya dengan Kalkulator Persentase?',
      answer:
        'Kalkulator Kenaikan Harga menghitung harga baru dari persen kenaikan yang sudah diketahui. Kalkulator Persentase bisa menghitung kebalikannya, yaitu berapa persen selisih antara harga lama dan harga baru.',
    },
    {
      question: 'Jika harga naik 10% lalu turun 10%, apakah kembali ke harga awal?',
      answer:
        'Tidak. Contohnya Rp100.000 naik 10% menjadi Rp110.000, lalu turun 10% menjadi Rp99.000. Penurunan dihitung dari harga yang sudah naik, jadi hasilnya lebih rendah dari harga awal.',
    },
    {
      question: 'Bagaimana jika harga turun?',
      answer:
        'Tool ini khusus untuk kenaikan, jadi persentase harus lebih dari 0. Untuk harga turun atau potongan harga, gunakan Kalkulator Diskon.',
    },
    {
      question: 'Apakah persentase boleh desimal atau lebih dari 100%?',
      answer:
        'Boleh. Ketik desimal dengan koma atau titik, misalnya 7,5. Kenaikan di atas 100% juga bisa, misalnya 200% berarti harga menjadi tiga kali lipat. Batasnya 10.000%.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-persentase', 'kalkulator-diskon', 'kalkulator-harga-jual', 'kalkulator-markup'],
}
