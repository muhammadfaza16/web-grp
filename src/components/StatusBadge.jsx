export function StatusBadge({ status }) {
  const variant =
    status === 'Tersedia'
      ? 'ready'
      : status === 'Dipesan'
        ? 'booked'
        : 'sold'

  return (
    <span className={`status status--${variant}`}>
      <span className="status__dot" aria-hidden="true" />
      <span>{status}</span>
    </span>
  )
}
