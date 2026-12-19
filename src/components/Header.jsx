import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { SHOWROOM_CONFIG, buildWhatsAppUrl } from '../data/units'
import { BrandMark } from './BrandMark'

const NAV_ITEMS = [
  { href: '#koleksi', label: 'Koleksi' },
  { href: '#inspeksi', label: 'Inspeksi' },
  { href: '#tukar-tambah', label: 'Tukar tambah' },
  { href: '#kontak', label: 'Kontak' },
]

export function Header({ readyCount }) {
  const [open, setOpen] = useState(false)
  const waUrl = buildWhatsAppUrl(
    `Halo ${SHOWROOM_CONFIG.name}, saya ingin menjadwalkan cek unit RX-King di showroom.`,
  )

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="topbar">
      <div className="topbar__stripe" aria-hidden="true" />
      <div className="container topbar__inner">
        <a href="#top" className="brand" aria-label={SHOWROOM_CONFIG.name}>
          <BrandMark size={36} />
          <span className="brand__text">
            <span className="brand__name">{SHOWROOM_CONFIG.shortBrand}</span>
            <span className="brand__sub">{SHOWROOM_CONFIG.city}</span>
          </span>
        </a>

        <nav className="nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar__actions">
          <span className="topbar__stock">
            <span className="status__dot" aria-hidden="true" />
            <span>{readyCount} siap jalan</span>
          </span>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--crimson"
          >
            <MessageCircle size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Atur kunjungan</span>
          </a>
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? (
            <X size={20} strokeWidth={1.6} />
          ) : (
            <Menu size={20} strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__status">
          <span className="status__dot" aria-hidden="true" />
          <span>
            {readyCount} unit siap jalan · {SHOWROOM_CONFIG.city}
          </span>
        </div>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="mobile-menu__link"
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={waUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn--crimson btn--lg"
          style={{ marginTop: 8, width: '100%' }}
          onClick={() => setOpen(false)}
        >
          <MessageCircle size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>Atur kunjungan showroom</span>
        </a>
      </div>
    </header>
  )
}
