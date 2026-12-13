import type { ToolPageContent } from '@/tools/types'

export const splitBillContent: ToolPageContent = {
  slug: 'split-bill',
  seoTitle: 'Split Bill Online: Kalkulator Patungan Tagihan dengan Pajak dan Service',
  seoDescription:
    'Bagi tagihan makan atau belanja bersama secara adil. Hitung pajak, service charge, patungan per orang, dan saran pembulatan ke Rp1.000 terdekat.',
  intro:
    'Masukkan subtotal tagihan, persentase pajak dan service charge jika ada, lalu jumlah orang. Kalkulator ini menghitung total tagihan akhir dan berapa yang harus dibayar setiap orang, lengkap dengan nominal bulat yang praktis untuk transfer.',
  howTo: [
    'Isi Subtotal tagihan, yaitu total harga sebelum pajak dan service charge. Angkanya biasanya tertulis di struk.',
    'Isi persentase Pajak / PPN dan Service charge sesuai struk, atau ketuk pilihan cepat. Kosongkan jika tidak ada.',
    'Isi Jumlah orang yang ikut patungan, minimal 2 orang.',
    'Tekan Hitung. Patungan per orang tampil besar, diikuti saran pembulatan, total akhir, serta rincian pajak dan service.',
    'Tekan Salin hasil atau Bagikan untuk mengirim rinciannya ke grup chat teman-temanmu.',
  ],
  examples: [
    {
      title: 'Makan bersama dengan pajak dan service',
      description: 'Subtotal Rp200.000, pajak 10%, service charge 5%, dibagi 4 orang.',
      rows: [
        { label: 'Pajak (200.000 × 10%)', value: 'Rp20.000' },
        { label: 'Service charge (200.000 × 5%)', value: 'Rp10.000' },
        { label: 'Total tagihan akhir', value: 'Rp230.000' },
        { label: 'Patungan per orang (230.000 ÷ 4)', value: 'Rp57.500', strong: true },
        { label: 'Saran pembulatan', value: 'Rp58.000' },
      ],
    },
    {
      title: 'Tanpa pajak dan service',
      description: 'Belanja bersama Rp100.000 tanpa biaya tambahan, dibagi 3 orang.',
      rows: [
        { label: 'Total tagihan akhir', value: 'Rp100.000' },
        { label: 'Patungan per orang (100.000 ÷ 3)', value: 'Rp33.333,33', strong: true },
        { label: 'Saran pembulatan', value: 'Rp34.000' },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung patungan',
    formula: [
      'Pajak = Subtotal × Persentase pajak ÷ 100',
      'Service charge = Subtotal × Persentase service ÷ 100',
      'Total akhir = Subtotal + Pajak + Service charge',
      'Patungan per orang = Total akhir ÷ Jumlah orang',
      'Saran pembulatan = dibulatkan ke atas ke Rp1.000 terdekat',
    ],
    paragraphs: [
      'Pada kalkulator ini, persentase pajak dan service charge sama-sama dihitung dari subtotal tagihan awal, lalu dijumlahkan menjadi total akhir. Beberapa tempat menghitung pajak setelah service charge ditambahkan, jadi bandingkan hasilnya dengan total di struk.',
      'Total akhir dibagi rata untuk semua orang. Karena hasil bagi sering tidak bulat, kalkulator juga memberi saran pembulatan ke atas ke Rp1.000 terdekat agar mudah ditransfer atau dibayar tunai. Pembulatan ke atas memastikan tagihan tetap tertutup, tetapi akibatnya jumlah yang dibayar semua orang bisa sedikit lebih besar dari tagihan sebenarnya. Kalkulator menampilkan besar kelebihan ini agar jelas.',
      'Kalkulator ini tidak memakai tarif pajak tertentu. Isi persentase sesuai yang tertulis di struk atau tagihanmu.',
    ],
  },
  faqs: [
    {
      question: 'Kenapa saran pembulatan selalu ke atas?',
      answer:
        'Agar uang yang terkumpul cukup untuk membayar tagihan. Jika dibulatkan ke bawah, total patungan bisa kurang dari tagihan. Kelebihannya kecil dan bisa dipakai untuk tip atau dikembalikan.',
    },
    {
      question: 'Apakah pajak dihitung dari subtotal atau dari subtotal + service?',
      answer:
        'Di kalkulator ini, pajak dan service charge sama-sama dihitung dari subtotal awal. Jika di struk pajak dihitung setelah service, total akhirnya bisa sedikit berbeda.',
    },
    {
      question: 'Berapa persen pajak yang harus saya isi?',
      answer:
        'Isi sesuai persentase yang tertulis di struk atau tagihan. Kalkulator ini sengaja tidak memasang tarif pajak otomatis karena besarnya bisa berbeda di setiap tempat.',
    },
    {
      question: 'Bagaimana jika setiap orang memesan menu dengan harga berbeda?',
      answer:
        'Kalkulator ini membagi tagihan sama rata. Jika ingin membagi sesuai pesanan masing-masing, hitung subtotal pesanan tiap orang, lalu tambahkan bagian pajak dan service sesuai persentasenya.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-tip', 'kalkulator-diskon', 'kalkulator-persentase', 'kalkulator-pajak'],
}
