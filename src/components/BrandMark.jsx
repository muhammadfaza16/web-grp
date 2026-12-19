export function BrandMark({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand__svg"
      aria-hidden="true"
    >
      {/* Flat retro-modern enamel plate */}
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="3"
        fill="#141312"
        stroke="#d1ac5b"
        strokeWidth="1.5"
      />
      {/* Top crimson racing inset bar */}
      <rect x="4" y="4" width="28" height="4" fill="#b11e24" />
      {/* Minimalist geometric 3-point Raja crown */}
      <path
        d="M8.5 23.5L10.5 13L18 18.2L25.5 13L27.5 23.5H8.5Z"
        fill="#f3eee4"
      />
      {/* Dual horizontal base pinstripes */}
      <rect x="8.5" y="25.8" width="19" height="2" fill="#d1ac5b" />
      <rect x="8.5" y="29" width="19" height="1.5" fill="#b11e24" />
    </svg>
  )
}
