import { useEffect } from 'react'
import { X } from 'lucide-react'
import { formatKm, formatRupiah } from '../data/units'
import { StatusBadge } from './StatusBadge'

const COMPARE_ROWS = [
  { label: 'Harga', render: (u) => <span className="tabular" style={{ fontWeight: 500 }}>{formatRupiah(u.price)}</span> },
  { label: 'Status', render: (u) => <StatusBadge status={u.status} /> },
  { label: 'Generasi', render: (u) => `${u.generation} (${u.year})` },
  { label: 'Kode mesin', render: (u) => <span className="mono">{u.engineCode}</span> },
  { label: 'Blok & piston', render: (u) => <span className="mono">{u.blockSpec}</span> },
  { label: 'Odometer', render: (u) => <span className="mono">{formatKm(u.odometerKm)}</span> },
  { label: 'Plat & pajak', render: (u) => `${u.plate} · s/d ${u.taxUntil}` },
  { label: 'Karburator', render: (u) => u.specs.Karburator },
  { label: 'Knalpot', render: (u) => u.specs.Knalpot },
  { label: 'Tangki & cat', render: (u) => u.specs['Tangki & cat'] },
  { label: 'Surat-surat', render: (u) => u.specs['Kelengkapan surat'] },
]

export function CompareModal({ units, onClose, onRemove, onOpenUnit }) {
  useEffect(() => {
    if (units.length === 0) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [units.length, onClose])

  return (
    <div
      className="overlay overlay--center"
      role="dialog"
      aria-modal="true"
      aria-label="Perbandingan unit RX-King"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2 className="modal__title">
            Perbandingan unit ({units.length})
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Tutup perbandingan"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="modal__body">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Spesifikasi</th>
                {units.map((unit) => (
                  <th key={unit.id}>
                    <div className="compare-head">
                      <img
                        src={unit.image}
                        alt={unit.name}
                        className="compare-head__img"
                      />
                      <div className="compare-head__row">
                        <button
                          type="button"
                          className="table-unit__name compare-head__title"
                          onClick={() => {
                            onClose()
                            onOpenUnit(unit)
                          }}
                        >
                          {unit.name}
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 28, height: 28 }}
                          onClick={() => onRemove(unit.id)}
                          aria-label={`Hapus ${unit.name} dari perbandingan`}
                        >
                          <X size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  {units.map((unit) => (
                    <td key={unit.id}>{row.render(unit)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
