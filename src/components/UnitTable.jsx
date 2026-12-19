import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { formatKm, formatRupiah } from '../data/units'
import { LiverySwatch } from './LiverySwatch'
import { StatusBadge } from './StatusBadge'

export function UnitTable({
  units,
  compareIds,
  onOpen,
  onToggleCompare,
}) {
  return (
    <div className="table-outer">
      <div className="table-hint" aria-hidden="true">
        Geser tabel ke samping untuk melihat semua kolom
      </div>
      <div className="table-wrap">
        <table className="spec-table">
        <thead>
          <tr>
            <th>Unit</th>
            <th>Generasi</th>
            <th>Blok & OS</th>
            <th>Plat & pajak</th>
            <th className="spec-table__num">Odometer</th>
            <th>Status</th>
            <th className="spec-table__num">Harga</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {units.map((unit) => {
            const isCompared = compareIds.includes(unit.id)
            const compareDisabled = !isCompared && compareIds.length >= 3

            return (
              <tr key={unit.id}>
                <td>
                  <div className="table-unit">
                    <img
                      src={unit.image}
                      alt={`${unit.name} ${unit.colorName}`}
                      className="table-unit__thumb"
                    />
                    <div>
                      <button
                        type="button"
                        className="table-unit__name"
                        onClick={() => onOpen(unit)}
                      >
                        {unit.name}
                      </button>
                      <div className="table-unit__sub">
                        <LiverySwatch
                          livery={unit.livery}
                          label={unit.colorName}
                        />
                        <span>{unit.colorName}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="mono">{unit.generation}</td>
                <td className="mono">{unit.blockSpec}</td>
                <td>
                  <div>{unit.plate}</div>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    s/d {unit.taxUntil}
                  </div>
                </td>
                <td className="spec-table__num mono">
                  {formatKm(unit.odometerKm)}
                </td>
                <td>
                  <StatusBadge status={unit.status} />
                </td>
                <td className="spec-table__num" style={{ fontWeight: 500 }}>
                  {formatRupiah(unit.price)}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => onOpen(unit)}
                    >
                      <span>Detail</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onToggleCompare(unit.id)}
                      disabled={compareDisabled}
                      aria-label={
                        isCompared
                          ? `Hapus ${unit.name} dari perbandingan`
                          : `Bandingkan ${unit.name}`
                      }
                      aria-pressed={isCompared}
                      style={
                        isCompared
                          ? {
                              borderColor: 'var(--accent)',
                              color: 'var(--accent-ink)',
                              background: 'var(--accent-soft)',
                            }
                          : undefined
                      }
                    >
                      {isCompared ? (
                        <Check size={14} strokeWidth={1.75} />
                      ) : (
                        <Plus size={14} strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      </div>
    </div>
  )
}
