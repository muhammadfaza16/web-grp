import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SHOWROOM_CONFIG, formatKm, formatRupiah } from '../data/units'
import { LiverySwatch } from './LiverySwatch'
import { StatusBadge } from './StatusBadge'

export function Hero({ units, onOpenUnit }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeUnit = units[activeIndex] || units[0]
  const readyCount = units.filter((u) => u.status === 'Tersedia').length
  const years = units.map((u) => u.year)
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)

  return (
    <section id="top" className="hero">
      <div className="container hero__grid enter">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <span className="plate-tag plate-tag--accent">2-tak · 132 cc</span>
            <span className="hero__meta">
              {SHOWROOM_CONFIG.catalogDate} · {SHOWROOM_CONFIG.city}
            </span>
          </div>

          <h1 className="hero__title">
            Yamaha RX-King
            <br />
            terverifikasi,
            <br />
            dokumen lengkap
          </h1>

          <div className="pinstripe pinstripe--short" aria-hidden="true" />

          <p className="hero__lead">
            Katalog unit RX-King di Pekalongan dengan data teknis terperinci:
            kode blok, ukuran oversize piston, masa pajak, dan catatan kondisi
            fisik tiap unit.
          </p>

          <div className="hero__actions">
            <a href="#koleksi" className="btn btn--crimson btn--lg">
              <span>Lihat {readyCount} unit tersedia</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a href="#inspeksi" className="btn btn--dark-outline btn--lg">
              <span>Prosedur inspeksi</span>
            </a>
          </div>

          <dl className="hero__ledger" aria-label="Ringkasan katalog">
            <div className="ledger__cell">
              <dt className="ledger__label">Stok aktif</dt>
              <dd className="ledger__value">
                {readyCount} / {units.length}
              </dd>
            </div>
            <div className="ledger__cell">
              <dt className="ledger__label">Rentang tahun</dt>
              <dd className="ledger__value">
                {minYear}–{maxYear}
              </dd>
            </div>
            <div className="ledger__cell">
              <dt className="ledger__label">Kapasitas</dt>
              <dd className="ledger__value">132 cc</dd>
            </div>
          </dl>
        </div>

        <div className="hero__stage">
          <figure className="hero__plate" style={{ margin: 0 }}>
            <div
              className="hero__plate-bar"
              style={{
                background: `linear-gradient(90deg, ${activeUnit.livery.base} 0%, ${activeUnit.livery.base} 74%, ${activeUnit.livery.stripe} 74%, ${activeUnit.livery.stripe} 92%, ${activeUnit.livery.trim} 92%, ${activeUnit.livery.trim} 100%)`,
              }}
              aria-hidden="true"
            />
            <div className="hero__frame">
              <img
                key={activeUnit.id}
                src={activeUnit.image}
                alt={`${activeUnit.name} ${activeUnit.colorName}`}
                className="hero__img"
              />
              <span className="hero__corner hero__corner--tl">
                No. {activeUnit.index} · {activeUnit.engineCode}
              </span>
              <div className="hero__corner hero__corner--tr">
                <StatusBadge status={activeUnit.status} />
              </div>
            </div>

            <figcaption className="hero__caption">
              <div className="hero__caption-left">
                <div className="hero__caption-title-row">
                  <LiverySwatch
                    livery={activeUnit.livery}
                    label={activeUnit.colorName}
                  />
                  <span className="hero__caption-title">{activeUnit.name}</span>
                </div>
                <div className="hero__caption-meta">
                  <span>{activeUnit.blockSpec}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatKm(activeUnit.odometerKm)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatRupiah(activeUnit.price)}</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => onOpenUnit(activeUnit)}
              >
                <span>Lembar unit</span>
                <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>

          <div
            className="hero__switcher"
            role="tablist"
            aria-label="Pilih unit pratinjau"
          >
            {units.map((unit, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`switcher-tab ${isActive ? 'switcher-tab--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="switcher-tab__top">
                    <span className="mono">{unit.index}</span>
                    <span
                      className="switcher-tab__dot"
                      style={{ backgroundColor: unit.livery.base }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="switcher-tab__label">{unit.year}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="hero__edge-stripe" aria-hidden="true" />
    </section>
  )
}
