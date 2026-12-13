import type { ToolPageContent } from '@/tools/types'

export const scorePercentageContent: ToolPageContent = {
  slug: 'kalkulator-persentase-nilai',
  seoTitle: 'Kalkulator Persentase Nilai: Ubah Skor Ujian ke Persen dan Cari Skor Minimal KKM',
  seoDescription:
    'Ubah skor ujian atau tugas menjadi persentase dari skor maksimal, atau cari skor minimal yang dibutuhkan untuk mencapai target persen atau KKM.',
  intro:
    'Ubah skor ujian, kuis, atau tugas menjadi persentase dari skor maksimal. Kamu juga bisa menghitung kebalikannya: berapa skor minimal yang harus dicapai agar memenuhi target persentase atau KKM.',
  howTo: [
    'Pilih perhitungan. Hitung Persentase untuk mengubah skor menjadi persen, atau Target Skor Minimal untuk mencari skor yang dibutuhkan.',
    'Untuk Hitung Persentase, isi skor yang diperoleh dan skor maksimal. Skor diperoleh tidak boleh melebihi skor maksimal.',
    'Untuk Target Skor Minimal, isi skor maksimal dan target persentase, misalnya 75% sesuai KKM.',
    'Tekan Hitung. Hasil utama tampil besar beserta selisih poinnya.',
    'Tekan Salin hasil atau Bagikan, atau Reset untuk menghitung ulang.',
  ],
  examples: [
    {
      title: 'Skor 42 dari 50',
      description: 'Mode Hitung Persentase. Skor diperoleh 42, skor maksimal 50.',
      rows: [
        { label: 'Persentase (42 ÷ 50 × 100)', value: '84%', strong: true },
        { label: 'Selisih ke nilai sempurna (50 − 42)', value: '8 poin' },
      ],
    },
    {
      title: 'Skor minimal untuk KKM 70%',
      description: 'Mode Target Skor Minimal. Skor maksimal 45, target 70%.',
      rows: [
        { label: 'Skor minimal (45 × 70 ÷ 100)', value: '31,5', strong: true },
        { label: 'Saran skor bulat (dibulatkan ke atas)', value: '32' },
        { label: 'Selisih dari skor maksimal (45 − 31,5)', value: '13,5 poin' },
      ],
    },
  ],
  about: {
    title: 'Rumus persentase nilai dan skor minimal',
    formula: [
      'Persentase nilai = Skor diperoleh ÷ Skor maksimal × 100',
      'Skor minimal = Skor maksimal × Target persentase ÷ 100',
    ],
    paragraphs: [
      'Persentase nilai menunjukkan seberapa besar bagian skor yang berhasil kamu raih. Ujian dengan skor maksimal 50 dan skor diperoleh 42 sama dengan 84%, setara nilai 84 dalam skala 100.',
      'Mode Target Skor Minimal membantu kamu tahu skor yang harus dicapai. Jika hasilnya desimal (misalnya 31,5) dan skor hanya bisa bilangan bulat, gunakan saran skor yang dibulatkan ke atas (32), karena 31 masih di bawah target.',
      'Batas KKM (Kriteria Ketuntasan Minimal) atau nilai lulus berbeda di setiap sekolah, mata pelajaran, maupun pengajar. Masukkan target sesuai ketentuan yang berlaku untukmu.',
      'Skor boleh desimal dengan koma (42,5) dan boleh memakai titik ribuan untuk angka besar (1.000).',
    ],
  },
  faqs: [
    {
      question: 'Bagaimana mengubah skor menjadi nilai 100?',
      answer:
        'Bagi skor yang diperoleh dengan skor maksimal, lalu kalikan 100. Hasil persentasenya sama dengan nilai dalam skala 100. Contoh 42 dari 50 menjadi 84.',
    },
    {
      question: 'Kenapa saran skor minimal dibulatkan ke atas?',
      answer:
        'Karena jika dibulatkan ke bawah, skornya jadi kurang dari target. Contoh target 70% dari 45 adalah 31,5. Skor 31 hanya 68,89%, sedangkan 32 sudah 71,11%.',
    },
    {
      question: 'Bolehkah skor diperoleh lebih besar dari skor maksimal?',
      answer:
        'Tidak. Kalkulator menolak isian seperti itu karena persentase akan lebih dari 100%. Jika ada nilai bonus, tambahkan bonusnya ke skor maksimal juga atau hitung terpisah.',
    },
    {
      question: 'Apa bedanya dengan Kalkulator Persentase biasa?',
      answer:
        'Kalkulator Persentase dipakai untuk uang dan perubahan harga. Kalkulator ini khusus untuk skor ujian dan target nilai, termasuk skor minimal untuk KKM.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer: 'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-persentase', 'kalkulator-nilai-akhir', 'kalkulator-konversi-nilai', 'kalkulator-rata-rata'],
}
