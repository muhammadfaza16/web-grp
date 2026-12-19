import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { formatKm, formatRupiah } from '../data/units'
import { LiverySwatch } from './LiverySwatch'
import { StatusBadge } from './StatusBadge'

export function UnitCard({
  unit,
  isFeatured,
  isCompared,
  compareDisabled,
  onOpen,
  onToggleCompare,
}) {
  const soldClass = unit.status === 'Terjual' ? 'card--sold' : ''
  const featuredClass = isFeatured ? 'card--featured' : ''

  return (
    <article className={`card ${soldClass} ${featuredClass}`.trim()}>
      <div
        className="card__livery-rule"
        style={{
          background: `linear-gradient(90deg, ${unit.livery.base} 0%, ${unit.livery.base} 72%, ${unit.livery.stripe} 72%, ${unit.livery.stripe} 90%, ${unit.livery.trim} 90%, ${unit.livery.trim} 100%)`,
        }}
        aria-hidden="true"
      />

      <button
        type="button"
        className="card__media"
        onClick={() => onOpen(unit)}
        aria-label={`Lihat detail ${unit.name}`}
      >
        <img
          src={unit.image}
          alt={`${unit.name} ${unit.colorName}`}
          className="card__img"
          loading={isFeatured ? 'eager' : 'lazy'}
        />
        <span className="card__plate">
          No. {unit.index} · {unit.engineCode}
        </span>
      </button>

      <div className="card__body">
        <div className="card__top">
          <div className="card__livery-meta">
            <LiverySwatch livery={unit.livery} label={unit.colorName} />
            <span>{unit.colorName}</span>
          </div>
          <StatusBadge status={unit.status} />
        </div>

        <div className="card__heading">
          <div>
            <h3 className="card__title">
              <button type="button" onClick={() => onOpen(unit)}>
                {unit.name}
              </button>
            </h3>
            <span className="card__plate-city">{unit.plate}</span>
          </div>
          <span className="card__price">{formatRupiah(unit.price)}</span>
        </div>

        <p className="card__summary">{unit.summary}</p>

        <div className="card__spec-grid">
          <div className="spec-cell">
            <span className="spec-cell__label">Blok & OS</span>
            <span className="spec-cell__val">{unit.blockSpec}</span>
          </div>
          <div className="spec-cell">
            <span className="spec-cell__label">Odometer</span>
            <span className="spec-cell__val">{formatKm(unit.odometerKm)}</span>
          </div>
          <div className="spec-cell">
            <span className="spec-cell__label">Pajak s/d</span>
            <span className="spec-cell__val">{unit.taxUntil}</span>
          </div>
        </div>

        <div className="card__footer">
          <button
            type="button"
            className="btn btn--ink btn--sm"
            onClick={() => onOpen(unit)}
          >
            <span>Lihat detail</span>
            <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`compare-check ${isCompared ? 'compare-check--active' : ''}`}
            onClick={() => onToggleCompare(unit.id)}
            disabled={compareDisabled}
            aria-pressed={isCompared}
            title={
              compareDisabled
                ? 'Maksimal 3 unit untuk dibandingkan'
                : 'Tambahkan ke perbandingan'
            }
          >
            {isCompared ? (
              <Check size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Plus size={14} strokeWidth={1.6} aria-hidden="true" />
            )}
            <span>{isCompared ? 'Dipilih' : 'Bandingkan'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
