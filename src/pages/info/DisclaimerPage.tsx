import { SITE } from '@/config/site'
import { InfoLayout } from './InfoLayout'

export function DisclaimerPage() {
  return (
    <InfoLayout
      title="Disclaimer"
      path="/disclaimer"
      description="Disclaimer DailyToolsID: hasil kalkulator bersifat estimasi dan bukan nasihat keuangan, pajak, hukum, atau akademik resmi."
    >
      <p>
        Semua tools di {SITE.name} disediakan untuk membantu perhitungan sehari-hari. Hasilnya bersifat{' '}
        <strong>estimasi</strong> dan dapat berbeda dari perhitungan resmi.
      </p>
      <h2>Bukan nasihat profesional</h2>
      <p>
        Hasil kalkulator keuangan, pajak, cicilan, dan bisnis bukan merupakan nasihat keuangan, pajak, atau hukum.
        Untuk keputusan penting, konsultasikan dengan pihak yang berwenang atau tenaga profesional.
      </p>
      <h2>Tarif dan ketentuan</h2>
      <p>
        Tarif pajak, suku bunga, tarif listrik, dan skala nilai dapat berbeda dan berubah sewaktu-waktu. Karena itu,
        tools yang membutuhkan tarif akan meminta kamu memasukkan tarif sendiri sesuai ketentuan yang berlaku.
      </p>
      <h2>Nilai akademik</h2>
      <p>
        Perhitungan IPK, IPS, dan nilai akhir mengikuti data yang kamu masukkan. Ketentuan resmi kampus atau sekolah
        tetap menjadi acuan utama.
      </p>
    </InfoLayout>
  )
}
