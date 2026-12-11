import { Link } from 'react-router-dom'
import { SITE } from '@/config/site'
import { TOOLS } from '@/data/tools'
import { InfoLayout } from './InfoLayout'

export function AboutPage() {
  return (
    <InfoLayout
      title="Tentang Kami"
      path="/about"
      description="Tentang DailyToolsID: platform alat bantu online gratis untuk kebutuhan sehari-hari masyarakat Indonesia, tanpa perlu daftar akun."
    >
      <p>
        <strong>{SITE.name}</strong> ({SITE.tagline}) adalah platform yang menyediakan berbagai alat bantu digital untuk
        kebutuhan sehari-hari. Kamu bisa memakai kalkulator, konverter, generator, dan alat produktivitas langsung dari
        browser, tanpa mengunduh aplikasi dan tanpa membuat akun.
      </p>
      <h2>Visi</h2>
      <p>Menjadi platform alat bantu digital yang praktis, mudah digunakan, dan bermanfaat bagi masyarakat Indonesia.</p>
      <h2>Misi</h2>
      <ul>
        <li>Menyediakan berbagai tools gratis yang berguna.</li>
        <li>Membuat perhitungan dan pekerjaan sehari-hari menjadi lebih mudah.</li>
        <li>Menghadirkan website yang cepat, ringan, dan mudah digunakan melalui HP.</li>
        <li>Mengembangkan platform secara bertahap berdasarkan kebutuhan pengguna.</li>
      </ul>
      <h2>Untuk siapa DailyToolsID?</h2>
      <p>
        Pelajar dan mahasiswa, pekerja kantoran, pemilik UMKM, freelancer, dan siapa saja yang membutuhkan alat bantu
        praktis. Kami sedang menyiapkan {TOOLS.length} tools dalam 7 kategori. Lihat semuanya di{' '}
        <Link to="/semua-tools">halaman Semua Tools</Link>.
      </p>
      <h2>Prinsip kami</h2>
      <ul>
        <li>Gratis untuk tools dasar dan tanpa registrasi.</li>
        <li>Perhitungan yang akurat dengan rumus yang dijelaskan.</li>
        <li>Data yang kamu masukkan diproses di perangkatmu sendiri.</li>
      </ul>
    </InfoLayout>
  )
}
