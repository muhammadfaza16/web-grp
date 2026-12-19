import { useEffect, useMemo, useState } from 'react'
import {
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react'
import { INSPECTION_STEPS, UNITS } from './data/units'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { UnitCard } from './components/UnitCard'
import { UnitTable } from './components/UnitTable'
import { UnitDrawer } from './components/UnitDrawer'
import { CompareModal } from './components/CompareModal'
import { InquirySection } from './components/InquirySection'
import { Footer } from './components/Footer'

const GENERATIONS = ['Semua', 'Cobra', 'Master', 'New']
const STATUSES = ['Semua', 'Tersedia', 'Dipesan', 'Terjual']

export default function App() {
  const [generation, setGeneration] = useState('Semua')
  const [statusFilter, setStatusFilter] = useState('Semua')
  const [sortBy, setSortBy] = useState('featured')
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [compareIds, setCompareIds] = useState([])
  const [compareOpen, setCompareOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const readyCount = useMemo(
    () => UNITS.filter((u) => u.status === 'Tersedia').length,
    [],
  )

  const generationCounts = useMemo(() => {
    const counts = { Semua: UNITS.length }
    for (const unit of UNITS) {
      counts[unit.generation] = (counts[unit.generation] || 0) + 1
    }
    return counts
  }, [])

  const filteredUnits = useMemo(() => {
    const query = search.trim().toLowerCase()

    const matches = UNITS.filter((unit) => {
      if (generation !== 'Semua' && unit.generation !== generation) return false
      if (statusFilter !== 'Semua' && unit.status !== statusFilter) return false
      if (!query) return true

      const haystack = [
        unit.name,
        unit.colorName,
        unit.year,
        unit.engineCode,
        unit.blockSpec,
        unit.plate,
        unit.generation,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(query)
    })

    const sorted = [...matches]
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sortBy === 'year-desc') sorted.sort((a, b) => b.year - a.year)
    if (sortBy === 'year-asc') sorted.sort((a, b) => a.year - b.year)
    return sorted
  }, [generation, statusFilter, sortBy, search])

  const comparedUnits = useMemo(
    () => compareIds.map((id) => UNITS.find((u) => u.id === id)).filter(Boolean),
    [compareIds],
  )

  const showEditorialSpread =
    viewMode === 'grid' &&
    generation === 'Semua' &&
    statusFilter === 'Semua' &&
    sortBy === 'featured' &&
    search.trim() === ''

  const toggleCompare = (unitId) => {
    setCompareIds((prev) => {
      if (prev.includes(unitId)) return prev.filter((id) => id !== unitId)
      if (prev.length >= 3) {
        setToast('Maksimal 3 unit untuk dibandingkan')
        return prev
      }
      return [...prev, unitId]
    })
  }

  const handleCopyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast('Ringkasan disalin ke clipboard')
    } catch {
      setToast('Tidak bisa menyalin otomatis, pilih teks secara manual')
    }
  }

  const resetFilters = () => {
    setGeneration('Semua')
    setStatusFilter('Semua')
    setSortBy('featured')
    setSearch('')
  }

  return (
    <>
      <Header readyCount={readyCount} />

      <main>
        <Hero units={UNITS} onOpenUnit={setSelectedUnit} />

        <section id="koleksi" className="section">
          <div className="container">
            <div className="section__head">
              <div className="section__head-copy">
                <span className="section__kicker">Indeks katalog</span>
                <h2 className="section__title">Koleksi unit</h2>
                <p className="section__subtitle">
                  Klik kartu unit untuk membuka lembar spesifikasi, checklist
                  inspeksi, dan catatan minus. Pakai mode daftar untuk cek
                  cepat harga dan ukuran blok.
                </p>
              </div>
              <div className="section__count-box">
                <span className="section__count-num">
                  {String(filteredUnits.length).padStart(2, '0')}
                </span>
                <span className="section__count-label">
                  dari {String(UNITS.length).padStart(2, '0')} unit
                </span>
              </div>
            </div>

            <div className="toolbar" role="region" aria-label="Filter katalog">
              <div className="toolbar__row">
                <div className="chip-group" role="group" aria-label="Generasi">
                  <span className="chip-group__label">Generasi</span>
                  {GENERATIONS.map((gen) => (
                    <button
                      key={gen}
                      type="button"
                      className={`chip ${generation === gen ? 'chip--active' : ''}`}
                      onClick={() => setGeneration(gen)}
                      aria-pressed={generation === gen}
                    >
                      <span>{gen}</span>
                      <span className="chip__count">
                        {generationCounts[gen] || 0}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="chip-group" role="group" aria-label="Status">
                  <span className="chip-group__label">Status</span>
                  {STATUSES.map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`chip ${statusFilter === status ? 'chip--active' : ''}`}
                      onClick={() => setStatusFilter(status)}
                      aria-pressed={statusFilter === status}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="toolbar__row toolbar__row--bottom">
                <div className="toolbar__controls">
                  <div className="search-box">
                    <Search
                      size={15}
                      strokeWidth={1.6}
                      className="search-box__icon"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      className="search-box__input"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari tahun, warna, kode"
                      aria-label="Cari unit"
                    />
                  </div>

                  <div className="select-wrap">
                    <select
                      className="select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Urutkan unit"
                    >
                      <option value="featured">Urutan katalog</option>
                      <option value="price-asc">Harga terendah</option>
                      <option value="price-desc">Harga tertinggi</option>
                      <option value="year-desc">Tahun terbaru</option>
                      <option value="year-asc">Tahun tertua</option>
                    </select>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.6}
                      className="select-wrap__icon"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div
                  className="view-toggle"
                  role="group"
                  aria-label="Mode tampilan"
                >
                  <button
                    type="button"
                    className={`view-toggle__btn ${viewMode === 'grid' ? 'view-toggle__btn--active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                  >
                    <LayoutGrid size={14} strokeWidth={1.6} aria-hidden="true" />
                    <span>Lookbook</span>
                  </button>
                  <button
                    type="button"
                    className={`view-toggle__btn ${viewMode === 'table' ? 'view-toggle__btn--active' : ''}`}
                    onClick={() => setViewMode('table')}
                    aria-pressed={viewMode === 'table'}
                  >
                    <List size={14} strokeWidth={1.6} aria-hidden="true" />
                    <span>Daftar</span>
                  </button>
                </div>
              </div>
            </div>

            {filteredUnits.length === 0 ? (
              <div className="empty-state">
                <h3 className="empty-state__title">Tidak ada unit yang cocok</h3>
                <p className="empty-state__text">
                  Ubah kata kunci pencarian atau reset filter untuk melihat
                  seluruh unit katalog.
                </p>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={resetFilters}
                >
                  Reset filter
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid">
                {filteredUnits.map((unit, idx) => {
                  const isCompared = compareIds.includes(unit.id)
                  const compareDisabled = !isCompared && compareIds.length >= 3
                  return (
                    <UnitCard
                      key={unit.id}
                      unit={unit}
                      isFeatured={showEditorialSpread && idx === 0}
                      isCompared={isCompared}
                      compareDisabled={compareDisabled}
                      onOpen={setSelectedUnit}
                      onToggleCompare={toggleCompare}
                    />
                  )
                })}
              </div>
            ) : (
              <UnitTable
                units={filteredUnits}
                compareIds={compareIds}
                onOpen={setSelectedUnit}
                onToggleCompare={toggleCompare}
              />
            )}
          </div>
        </section>

        <section id="inspeksi" className="section section--dark">
          <div className="container">
            <div className="section__head">
              <div className="section__head-copy">
                <span className="section__kicker section__kicker--dark">
                  Prosedur bengkel
                </span>
                <h2 className="section__title section__title--dark">
                  Standar inspeksi
                </h2>
                <p className="section__subtitle section__subtitle--dark">
                  Empat pemeriksaan wajib sebelum sebuah RX-King masuk ke
                  lookbook ini.
                </p>
              </div>
              <div className="pinstripe pinstripe--short" aria-hidden="true" />
            </div>

            <div className="steps">
              {INSPECTION_STEPS.map((step) => (
                <article key={step.number} className="step">
                  <span className="step__num">{step.number}</span>
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__desc">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <InquirySection onCopyText={handleCopyText} />
      </main>

      <Footer />

      {comparedUnits.length > 0 && (
        <div className="compare-bar" role="region" aria-label="Unit dibandingkan">
          <div className="compare-bar__info">
            <span className="tabular">{comparedUnits.length}/3 dipilih</span>
          </div>
          <div className="compare-bar__chips">
            {comparedUnits.map((unit) => (
              <span key={unit.id} className="compare-bar__chip">
                <span>{unit.shortName}</span>
                <button
                  type="button"
                  className="compare-bar__remove"
                  onClick={() => toggleCompare(unit.id)}
                  aria-label={`Hapus ${unit.name}`}
                >
                  <X size={13} strokeWidth={1.75} />
                </button>
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn--crimson btn--sm"
              onClick={() => setCompareOpen(true)}
              disabled={comparedUnits.length < 2}
              title={
                comparedUnits.length < 2
                  ? 'Pilih minimal 2 unit'
                  : 'Buka tabel perbandingan'
              }
            >
              Bandingkan
            </button>
            <button
              type="button"
              className="compare-bar__remove"
              onClick={() => setCompareIds([])}
              aria-label="Bersihkan pilihan perbandingan"
            >
              <X size={16} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      )}

      <UnitDrawer
        unit={selectedUnit}
        unitList={filteredUnits.length > 0 ? filteredUnits : UNITS}
        isCompared={selectedUnit ? compareIds.includes(selectedUnit.id) : false}
        compareDisabled={
          selectedUnit
            ? !compareIds.includes(selectedUnit.id) && compareIds.length >= 3
            : false
        }
        onClose={() => setSelectedUnit(null)}
        onSelectUnit={setSelectedUnit}
        onToggleCompare={toggleCompare}
        onCopySummary={handleCopyText}
      />

      {compareOpen && comparedUnits.length >= 1 && (
        <CompareModal
          units={comparedUnits}
          onClose={() => setCompareOpen(false)}
          onRemove={(id) => {
            toggleCompare(id)
            if (comparedUnits.length <= 2) setCompareOpen(false)
          }}
          onOpenUnit={setSelectedUnit}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
