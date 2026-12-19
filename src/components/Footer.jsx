import { SHOWROOM_CONFIG } from '../data/units'
import { BrandMark } from './BrandMark'

export function Footer() {
  return (
    <footer id="kontak" className="footer">
      <div className="footer__stripe" aria-hidden="true" />
      <div className="container">
        <div className="footer__masthead">
          <div className="footer__brand-lockup">
            <BrandMark size={44} />
            <div className="footer__brand-copy">
              <span className="footer__wordmark">{SHOWROOM_CONFIG.name}</span>
              <span className="footer__tagline">
                Showroom & arsip RX-King pilihan · {SHOWROOM_CONFIG.region}
              </span>
            </div>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <span className="footer__heading">Prinsip katalog</span>
            <p className="footer__text" style={{ maxWidth: '38ch' }}>
              Seluruh kode blok, ukuran oversize, status surat, dan catatan
              minus ditulis terbuka agar pembeli bisa menilai unit sejak dari
              lookbook.
            </p>
          </div>

          <div className="footer__col">
            <span className="footer__heading">Lokasi & jadwal cek fisik</span>
            <p className="footer__text">{SHOWROOM_CONFIG.address}</p>
            <p className="footer__text">{SHOWROOM_CONFIG.hours}</p>
          </div>

          <div className="footer__col">
            <span className="footer__heading">Kontak</span>
            <p className="footer__text mono">
              WA: {SHOWROOM_CONFIG.whatsappDisplay}
            </p>
            <p className="footer__text">
              Ganti nomor dan alamat pada{' '}
              <code className="mono" style={{ fontSize: 12 }}>
                src/data/units.js
              </code>{' '}
              sebelum dipakai untuk jualan.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            {SHOWROOM_CONFIG.name} · Lookbook {SHOWROOM_CONFIG.catalogDate}
          </span>
          <span>Data unit contoh untuk keperluan katalog</span>
        </div>
      </div>
    </footer>
  )
}
