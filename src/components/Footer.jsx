import { SHOWROOM_CONFIG, buildWhatsAppUrl } from '../data/units'
import { BrandMark } from './BrandMark'

export function Footer() {
  const defaultMessage = `Halo ${SHOWROOM_CONFIG.name}, saya ingin menanyakan ketersediaan unit RX-King.`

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
                Kurasi Yamaha RX-King · {SHOWROOM_CONFIG.region}
              </span>
            </div>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <span className="footer__heading">Catatan garasi</span>
            <p className="footer__text" style={{ maxWidth: '38ch' }}>
              Ruang jual beli dan tukar tambah Yamaha RX-King di Pekalongan.
              Kami memilih unit yang layak rawat dan menyajikan kondisinya
              dengan angka yang presisi.
            </p>
          </div>

          <div className="footer__col">
            <span className="footer__heading">Lokasi & jadwal kunjungan</span>
            <p className="footer__text">{SHOWROOM_CONFIG.address}</p>
            <p className="footer__text">{SHOWROOM_CONFIG.hours}</p>
          </div>

          <div className="footer__col">
            <span className="footer__heading">WhatsApp</span>
            <a
              href={buildWhatsAppUrl(
                defaultMessage,
                SHOWROOM_CONFIG.whatsappNumber,
              )}
              target="_blank"
              rel="noreferrer"
              className="footer__text footer__link mono"
            >
              {SHOWROOM_CONFIG.whatsappDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(
                defaultMessage,
                SHOWROOM_CONFIG.whatsappSecondaryNumber,
              )}
              target="_blank"
              rel="noreferrer"
              className="footer__text footer__link mono"
            >
              {SHOWROOM_CONFIG.whatsappSecondaryDisplay}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            {SHOWROOM_CONFIG.name} · Lookbook {SHOWROOM_CONFIG.catalogDate}
          </span>
          <span>Data unit contoh — ganti dengan inventaris asli sebelum dipublikasikan</span>
        </div>
      </div>
    </footer>
  )
}
