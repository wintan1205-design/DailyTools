import { SITE } from '@/config/site'
import { InfoLayout, Placeholder } from './InfoLayout'

export function PrivacyPage() {
  return (
    <InfoLayout
      title="Kebijakan Privasi"
      path="/privacy-policy"
      description="Kebijakan privasi DailyToolsID: data apa yang disimpan, bagaimana localStorage digunakan, dan hak kamu sebagai pengguna."
    >
      <p>
        Terakhir diperbarui: <Placeholder>{SITE.lastUpdated}</Placeholder>
      </p>
      <p>Halaman ini menjelaskan bagaimana {SITE.name} menangani data saat kamu menggunakan website ini.</p>
      <h2>Tanpa akun dan tanpa database</h2>
      <p>
        {SITE.name} dapat digunakan tanpa registrasi. Kami tidak meminta nama, email, atau data pribadi lain untuk
        memakai tools. Angka dan teks yang kamu masukkan ke dalam tools diproses langsung di browser perangkatmu.
      </p>
      <h2>Data yang disimpan di perangkatmu (localStorage)</h2>
      <p>Untuk kenyamanan, beberapa preferensi disimpan di browser perangkatmu sendiri, yaitu:</p>
      <ul>
        <li>Pilihan tema (mode terang atau gelap).</li>
        <li>Daftar tools favorit.</li>
        <li>Riwayat tools yang terakhir dibuka.</li>
      </ul>
      <p>
        Data ini tidak dikirim ke server kami. Kamu dapat menghapusnya kapan saja melalui pengaturan browser (hapus data
        situs) atau tombol “Hapus riwayat” di halaman utama.
      </p>
      <h2>Layanan pihak ketiga</h2>
      <p>
        Saat ini {SITE.name} belum menggunakan layanan analitik atau iklan. Jika di kemudian hari layanan tersebut
        digunakan, kebijakan ini akan diperbarui terlebih dahulu.
      </p>
      <h2>Hosting</h2>
      <p>
        Website ini di-hosting pada penyedia hosting statis. Seperti website pada umumnya, penyedia hosting dapat
        mencatat data teknis standar (misalnya alamat IP dan jenis browser) untuk keperluan keamanan dan operasional.
      </p>
      <h2>Kontak</h2>
      <p>
        Pertanyaan tentang kebijakan ini dapat dikirim ke <Placeholder>{SITE.contactEmail}</Placeholder>.
      </p>
    </InfoLayout>
  )
}
