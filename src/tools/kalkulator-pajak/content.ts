import type { ToolPageContent } from '@/tools/types'

export const taxContent: ToolPageContent = {
  slug: 'kalkulator-pajak',
  seoTitle: 'Kalkulator Pajak Online: Hitung PPN, DPP, dan Harga Termasuk Pajak',
  seoDescription:
    'Hitung nominal pajak dan harga total dari harga sebelum pajak (DPP), atau pisahkan pajak dari harga yang sudah termasuk pajak. Tarif kamu isi sendiri.',
  intro:
    'Pilih mode Tambah Pajak untuk menghitung pajak dari harga sebelum pajak, atau Pisahkan Pajak untuk memecah harga yang sudah termasuk pajak menjadi harga dasar (DPP) dan nominal pajaknya. Tarif pajak kamu isi sendiri.',
  howTo: [
    'Pilih mode. Tambah Pajak jika harga yang kamu punya belum termasuk pajak. Pisahkan Pajak jika harga sudah termasuk pajak, misalnya total di struk.',
    'Isi nominal harga dalam Rupiah. Titik ribuan muncul otomatis.',
    'Isi tarif pajak dalam persen sesuai ketentuan yang berlaku untukmu. Isi 0 jika tidak ada pajak.',
    'Tekan Hitung. Harga dasar (DPP), nominal pajak, dan harga total tampil bersamaan.',
    'Tekan Salin hasil atau Bagikan untuk mengirim rinciannya, atau Reset untuk menghitung harga lain.',
  ],
  examples: [
    {
      title: 'Tambah Pajak: harga Rp1.000.000, tarif 11%',
      description: 'Harga barang sebelum pajak Rp1.000.000 dan tarif pajak yang dipakai 11%.',
      rows: [
        { label: 'Nominal pajak (1.000.000 × 11 ÷ 100)', value: 'Rp110.000' },
        { label: 'Harga total (1.000.000 + 110.000)', value: 'Rp1.110.000', strong: true },
      ],
    },
    {
      title: 'Pisahkan Pajak: harga Rp1.110.000 sudah termasuk pajak 11%',
      description: 'Total di nota Rp1.110.000 sudah termasuk pajak 11%. Berapa harga dasarnya?',
      rows: [
        { label: 'Harga dasar / DPP (1.110.000 ÷ 1,11)', value: 'Rp1.000.000', strong: true },
        { label: 'Nominal pajak (1.110.000 − 1.000.000)', value: 'Rp110.000' },
      ],
    },
    {
      title: 'Tambah Pajak dengan tarif desimal 2,5%',
      description: 'Jasa senilai Rp4.000.000 dikenai tarif 2,5% (contoh tarif bebas, bukan aturan resmi).',
      rows: [
        { label: 'Nominal pajak (4.000.000 × 2,5 ÷ 100)', value: 'Rp100.000' },
        { label: 'Harga total (4.000.000 + 100.000)', value: 'Rp4.100.000', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung pajak',
    formula: [
      'Tambah Pajak: Pajak = Harga dasar × Tarif ÷ 100',
      'Tambah Pajak: Harga total = Harga dasar + Pajak',
      'Pisahkan Pajak: Harga dasar = Harga total ÷ (1 + Tarif ÷ 100)',
      'Pisahkan Pajak: Pajak = Harga total − Harga dasar',
    ],
    paragraphs: [
      'Harga dasar atau DPP (Dasar Pengenaan Pajak) adalah harga sebelum pajak. Pajak dihitung dari angka ini, lalu ditambahkan untuk mendapatkan harga total.',
      'Jika harga yang kamu punya sudah termasuk pajak, kamu tidak bisa langsung mengalikan harga itu dengan tarif. Contohnya Rp1.110.000 × 11% = Rp122.100, padahal pajak di dalamnya hanya Rp110.000. Cara yang benar adalah membagi harga total dengan (1 + tarif), itulah yang dilakukan mode Pisahkan Pajak.',
      'Hasil dihitung sampai sen dan ditampilkan dalam format Rupiah. Karena pembulatan sen, mode Pisahkan Pajak kadang menghasilkan selisih beberapa sen dibanding nota resmi.',
      'Tarif pajak selalu kamu isi sendiri. DailyToolsID tidak menetapkan tarif resmi karena aturan pajak bisa berubah dan berbeda untuk tiap jenis barang atau jasa. Angka 11% di halaman ini hanya contoh.',
    ],
  },
  faqs: [
    {
      question: 'Apa bedanya mode Tambah Pajak dan Pisahkan Pajak?',
      answer:
        'Tambah Pajak dipakai jika harga belum termasuk pajak: pajak dihitung lalu ditambahkan. Pisahkan Pajak dipakai jika harga sudah termasuk pajak: kalkulator memecahnya menjadi harga dasar (DPP) dan pajak di dalamnya.',
    },
    {
      question: 'Berapa tarif PPN yang berlaku sekarang?',
      answer:
        'Kalkulator ini sengaja tidak menetapkan tarif karena aturan pajak bisa berubah dan ada ketentuan khusus untuk barang atau jasa tertentu. Cek tarif yang berlaku di situs resmi Direktorat Jenderal Pajak (pajak.go.id) atau tanyakan kepada konsultan pajak, lalu masukkan tarifnya di sini.',
    },
    {
      question: 'Apa itu DPP?',
      answer:
        'DPP adalah Dasar Pengenaan Pajak, yaitu nilai yang menjadi dasar untuk menghitung pajak. Di kalkulator ini, DPP sama dengan harga sebelum pajak yang kamu masukkan atau yang dipisahkan dari harga total.',
    },
    {
      question: 'Kenapa harga termasuk pajak tidak cukup dikali tarif?',
      answer:
        'Karena pajak dihitung dari harga dasar, bukan dari harga total. Mengalikan harga total dengan tarif membuat pajak terlihat lebih besar dari seharusnya. Gunakan mode Pisahkan Pajak agar hasilnya tepat.',
    },
    {
      question: 'Apakah tarif 0% boleh dipakai?',
      answer:
        'Boleh. Dengan tarif 0%, nominal pajak Rp0 dan harga total sama dengan harga dasar. Tarif bisa diisi dari 0% sampai 100%, termasuk desimal seperti 2,5.',
    },
    {
      question: 'Apakah hasil kalkulator ini bisa dipakai untuk laporan pajak resmi?',
      answer:
        'Hasilnya adalah perhitungan matematis dari angka yang kamu masukkan, bukan nasihat pajak. Untuk pelaporan resmi, ikuti ketentuan yang berlaku dan konsultasikan dengan pihak yang berwenang.',
    },
  ],
  related: ['kalkulator-diskon', 'split-bill', 'kalkulator-persentase', 'kalkulator-harga-jual'],
}
