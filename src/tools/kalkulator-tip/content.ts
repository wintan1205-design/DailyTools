import type { ToolPageContent } from '@/tools/types'

export const tipContent: ToolPageContent = {
  slug: 'kalkulator-tip',
  seoTitle: 'Kalkulator Tip Online: Hitung Tip dan Total Bayar per Orang',
  seoDescription:
    'Hitung nominal tip dari total tagihan, total yang harus dibayar, serta tip dan total bayar per orang saat makan bersama. Gratis dan langsung di HP.',
  intro:
    'Masukkan total tagihan, persentase tip, dan jumlah orang. Kalkulator ini menghitung berapa tip yang diberikan, total yang dibayar, dan bagian masing-masing orang jika ditanggung bersama.',
  howTo: [
    'Isi Total tagihan dalam Rupiah. Tip akan dihitung dari angka ini.',
    'Isi Persentase tip, atau ketuk pilihan cepat seperti 10% atau 15%. Isi 0 jika tidak memberi tip.',
    'Isi Jumlah orang. Biarkan 1 jika dibayar sendiri, atau ubah jika tagihan ditanggung bersama.',
    'Tekan Hitung. Nominal tip, total pembayaran, dan bagian per orang langsung tampil.',
    'Tekan Salin hasil atau Bagikan untuk mengirim rinciannya ke grup, atau Reset untuk menghitung ulang.',
  ],
  examples: [
    {
      title: 'Makan berdua, tip 10%',
      description: 'Tagihan makan malam Rp200.000, memberi tip 10%, dibayar berdua.',
      rows: [
        { label: 'Nominal tip (200.000 × 10 ÷ 100)', value: 'Rp20.000' },
        { label: 'Total pembayaran (200.000 + 20.000)', value: 'Rp220.000' },
        { label: 'Tip per orang (20.000 ÷ 2)', value: 'Rp10.000' },
        { label: 'Total per orang (220.000 ÷ 2)', value: 'Rp110.000', strong: true },
      ],
    },
    {
      title: 'Bayar sendiri, tip 15%',
      description: 'Tagihan kafe Rp85.000 dan ingin memberi tip 15%.',
      rows: [
        { label: 'Nominal tip (85.000 × 15 ÷ 100)', value: 'Rp12.750' },
        { label: 'Total pembayaran (85.000 + 12.750)', value: 'Rp97.750', strong: true },
      ],
    },
    {
      title: 'Rombongan 6 orang, tip 5%',
      description: 'Tagihan restoran Rp1.200.000 ditanggung 6 orang dengan tip 5%.',
      rows: [
        { label: 'Nominal tip (1.200.000 × 5 ÷ 100)', value: 'Rp60.000' },
        { label: 'Total pembayaran', value: 'Rp1.260.000' },
        { label: 'Total per orang (1.260.000 ÷ 6)', value: 'Rp210.000', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung tip',
    formula: [
      'Tip = Total tagihan × Persentase tip ÷ 100',
      'Total pembayaran = Total tagihan + Tip',
      'Tip per orang = Tip ÷ Jumlah orang',
      'Total per orang = Total pembayaran ÷ Jumlah orang',
    ],
    paragraphs: [
      'Tip dihitung dari total tagihan yang kamu masukkan. Jika struk sudah memuat pajak atau service charge dan kamu ingin tip dihitung dari angka sebelum itu, masukkan subtotal sebelum pajak sebagai total tagihan.',
      'Jika dibagi beberapa orang, tip dan total pembayaran dibagi rata. Angka per orang dibulatkan sampai sen, jadi jika dikalikan kembali bisa berbeda beberapa sen dari total.',
      'Memberi tip tidak wajib dan besarnya tergantung kebiasaan serta kerelaan. Kalkulator ini hanya membantu menghitung angkanya.',
    ],
  },
  faqs: [
    {
      question: 'Tip dihitung dari harga sebelum atau sesudah pajak?',
      answer:
        'Dari angka yang kamu masukkan sebagai total tagihan. Jika ingin tip dari harga sebelum pajak, masukkan subtotal sebelum pajak. Jika ingin dari total akhir di struk, masukkan total akhir tersebut.',
    },
    {
      question: 'Berapa persen tip yang umum?',
      answer:
        'Tidak ada aturan baku. Besarnya tergantung kebiasaan tempat, kualitas pelayanan, dan kerelaanmu. Pilihan cepat 5% sampai 20% hanya untuk memudahkan.',
    },
    {
      question: 'Apa bedanya tip dan service charge?',
      answer:
        'Service charge biasanya sudah ditetapkan tempat makan dan tercantum di struk. Tip adalah pemberian tambahan secara sukarela. Untuk membagi tagihan yang memuat pajak dan service charge, gunakan Split Bill.',
    },
    {
      question: 'Kenapa jumlah orang tidak boleh desimal?',
      answer:
        'Karena tagihan dibagi untuk orang, jumlahnya harus bilangan bulat, misalnya 1, 2, atau 5. Jumlah orang bisa 1 sampai 1.000.',
    },
    {
      question: 'Apakah tip 0% boleh?',
      answer: 'Boleh. Dengan tip 0%, nominal tip Rp0 dan total pembayaran sama dengan total tagihan.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['split-bill', 'kalkulator-pajak', 'kalkulator-persentase', 'kalkulator-diskon'],
}
