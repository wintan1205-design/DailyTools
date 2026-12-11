import { SITE } from '@/config/site'
import { InfoLayout, Placeholder } from './InfoLayout'

export function ContactPage() {
  return (
    <InfoLayout
      title="Kontak"
      path="/contact"
      description="Hubungi tim DailyToolsID untuk saran tools baru, laporan kesalahan perhitungan, atau pertanyaan seputar website."
    >
      <p>
        Punya saran tools baru, menemukan hasil perhitungan yang keliru, atau ingin bertanya? Kami senang mendengar
        masukanmu.
      </p>
      <h2>Email</h2>
      <p>
        <Placeholder>{SITE.contactEmail}</Placeholder>
      </p>
      <h2>Saat melaporkan kesalahan</h2>
      <p>Agar mudah ditindaklanjuti, sertakan informasi berikut:</p>
      <ul>
        <li>Nama tools yang digunakan.</li>
        <li>Angka atau teks yang kamu masukkan.</li>
        <li>Hasil yang muncul dan hasil yang kamu harapkan.</li>
      </ul>
    </InfoLayout>
  )
}
