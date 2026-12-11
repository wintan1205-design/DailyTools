import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'
import { InfoLayout, Placeholder } from './InfoLayout'

export function TermsPage() {
  return (
    <InfoLayout
      title="Syarat & Ketentuan"
      path="/terms-of-service"
      description="Syarat dan ketentuan penggunaan DailyToolsID, termasuk batasan tanggung jawab atas hasil perhitungan tools."
    >
      <p>
        Terakhir diperbarui: <Placeholder>{SITE.lastUpdated}</Placeholder>
      </p>
      <p>Dengan menggunakan {SITE.name}, kamu dianggap menyetujui syarat dan ketentuan berikut.</p>
      <h2>Penggunaan layanan</h2>
      <ul>
        <li>Tools dasar {SITE.name} dapat digunakan secara gratis untuk keperluan pribadi maupun usaha.</li>
        <li>Dilarang menggunakan website ini untuk kegiatan yang melanggar hukum atau mengganggu layanan.</li>
      </ul>
      <h2>Hasil perhitungan</h2>
      <p>
        Kami berupaya agar setiap rumus akurat. Namun hasil tools bersifat estimasi dan disediakan apa adanya. Baca juga{' '}
        <Link to="/disclaimer">Disclaimer</Link>.
      </p>
      <h2>Perubahan layanan</h2>
      <p>
        Fitur, tampilan, dan isi website dapat berubah sewaktu-waktu seiring pengembangan. Syarat ini juga dapat
        diperbarui, dan tanggal pembaruan akan dicantumkan di halaman ini.
      </p>
      <h2>Pengelola</h2>
      <p>
        Website ini dikelola oleh <Placeholder>{SITE.ownerName}</Placeholder>. Kontak:{' '}
        <Placeholder>{SITE.contactEmail}</Placeholder>.
      </p>
    </InfoLayout>
  )
}
