export function LiverySwatch({ livery, label }) {
  return (
    <span
      className="swatch"
      title={label}
      aria-label={label ? `Warna ${label}` : undefined}
    >
      <span style={{ backgroundColor: livery.base }} />
      <span style={{ backgroundColor: livery.stripe }} />
      <span style={{ backgroundColor: livery.trim }} />
    </span>
  )
}
