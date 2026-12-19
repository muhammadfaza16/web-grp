import { useEffect } from 'react'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageCircle,
  Plus,
  X,
} from 'lucide-react'
import {
  SHOWROOM_CONFIG,
  buildWhatsAppUrl,
  formatKm,
  formatRupiah,
} from '../data/units'
import { LiverySwatch } from './LiverySwatch'
import { StatusBadge } from './StatusBadge'

export function UnitDrawer({
  unit,
  unitList,
  isCompared,
  compareDisabled,
  onClose,
  onSelectUnit,
  onToggleCompare,
  onCopySummary,
}) {
  const currentIndex = unit ? unitList.findIndex((u) => u.id === unit.id) : -1
  const prevUnit = currentIndex > 0 ? unitList[currentIndex - 1] : null
  const nextUnit =
    currentIndex >= 0 && currentIndex < unitList.length - 1
      ? unitList[currentIndex + 1]
      : null

  useEffect(() => {
    if (!unit) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && prevUnit) onSelectUnit(prevUnit)
      if (event.key === 'ArrowRight' && nextUnit) onSelectUnit(nextUnit)
    }

    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [unit, prevUnit, nextUnit, onClose, onSelectUnit])

  if (!unit) return null

  const waMessage =
    unit.status === 'Terjual'
      ? `Halo ${SHOWROOM_CONFIG.name}, saya lihat arsip ${unit.name} (${unit.id}). Jika ada unit serupa, kabari ya.`
      : `Halo ${SHOWROOM_CONFIG.name}, saya tertarik dengan ${unit.name} (${unit.colorName}, ${formatRupiah(unit.price)}, Ref: ${unit.id}). Apakah unit masih bisa dicek langsung?`

  const waUrl = buildWhatsAppUrl(waMessage)

  const copyText = [
    `${unit.name} — ${unit.colorName}`,
    `Harga: ${formatRupiah(unit.price)} (${unit.status})`,
    `Blok & piston: ${unit.blockSpec}`,
    `Odometer: ${formatKm(unit.odometerKm)}`,
    `Plat & pajak: ${unit.plate}, s/d ${unit.taxUntil}`,
    `Ref: ${unit.id} · ${SHOWROOM_CONFIG.name}`,
  ].join('\n')

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail unit ${unit.name}`}
      onClick={onClose}
    >
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__header">
          <div className="drawer__meta">
            <span>Unit {unit.index}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.engineCode}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.id.toUpperCase()}</span>
          </div>

          <div className="drawer__nav">
            <button
              type="button"
              className="icon-btn"
              onClick={() => prevUnit && onSelectUnit(prevUnit)}
              disabled={!prevUnit}
              aria-label="Unit sebelumnya"
              title="Unit sebelumnya (Panah kiri)"
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => nextUnit && onSelectUnit(nextUnit)}
              disabled={!nextUnit}
              aria-label="Unit berikutnya"
              title="Unit berikutnya (Panah kanan)"
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Tutup lembar unit"
              style={{ marginLeft: 4 }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="drawer__scroll">
          <div className="drawer__media">
            <img
              src={unit.image}
              alt={`${unit.name} ${unit.colorName}`}
              className="drawer__img"
            />
          </div>

          <div>
            <div className="drawer__title-row">
              <div>
                <h2 className="drawer__title">{unit.name}</h2>
                <div className="drawer__livery">
                  <LiverySwatch livery={unit.livery} label={unit.colorName} />
                  <span>{unit.colorName}</span>
                  <span aria-hidden="true">·</span>
                  <span>Generasi {unit.generation}</span>
                </div>
              </div>
              <div className="drawer__price-col">
                <span className="drawer__price">
                  {formatRupiah(unit.price)}
                </span>
                <StatusBadge status={unit.status} />
              </div>
            </div>
          </div>

          <p className="drawer__summary">{unit.summary}</p>

          <div className="pinstripe" aria-hidden="true" />

          <section className="drawer__block">
            <h3 className="drawer__block-title">Spesifikasi & dokumen</h3>
            <dl className="dl">
              {Object.entries(unit.specs).map(([label, value]) => (
                <div key={label} className="dl__row">
                  <dt className="dl__term">{label}</dt>
                  <dd className="dl__desc">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="drawer__block">
            <h3 className="drawer__block-title">Checklist inspeksi bengkel</h3>
            <ul className="checklist">
              {unit.checklist.map((entry) => (
                <li key={entry.item} className="checklist__item">
                  <span className="checklist__left">
                    <Check
                      size={16}
                      strokeWidth={1.75}
                      className="checklist__icon"
                      aria-hidden="true"
                    />
                    <span>{entry.item}</span>
                  </span>
                  <span className="checklist__state">{entry.state}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer__block">
            <h3 className="drawer__block-title">Catatan kondisi & minus</h3>
            <ul className="notes-list">
              {unit.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="drawer__footer">
          <div className="drawer__footer-left">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onCopySummary(copyText)}
            >
              <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Salin ringkasan</span>
            </button>
            <button
              type="button"
              className={`compare-check ${isCompared ? 'compare-check--active' : ''}`}
              style={{ height: 36 }}
              onClick={() => onToggleCompare(unit.id)}
              disabled={compareDisabled}
              aria-pressed={isCompared}
            >
              {isCompared ? (
                <Check size={15} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Plus size={15} strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{isCompared ? 'Dibandingkan' : 'Bandingkan'}</span>
            </button>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className={`btn ${unit.status === 'Terjual' ? 'btn--primary' : 'btn--accent'}`}
          >
            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>
              {unit.status === 'Terjual'
                ? 'Titip cari unit serupa'
                : 'Tanya unit via WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}
