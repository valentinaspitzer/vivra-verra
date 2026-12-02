/* Flechas desenhadas à mão */
const PATHS = {
  right: { vb: '0 0 64 24', d: 'M2 13 C 14 10, 30 15, 58 11 M48 3 C 52 6, 56 9, 59 11 C 55 14, 51 17, 47 21' },
  left: { vb: '0 0 64 24', d: 'M62 12 C 48 15, 30 9, 6 13 M16 4 C 12 7, 8 10, 5 13 C 9 15, 13 18, 17 21' },
  up: { vb: '0 0 24 44', d: 'M12 42 C 10 30, 14 18, 11 4 M4 13 C 7 9, 9 6, 11 3 C 14 6, 16 9, 20 12' },
  down: { vb: '0 0 24 44', d: 'M12 2 C 14 14, 10 26, 13 40 M5 31 C 8 35, 10 38, 13 41 C 15 37, 17 34, 20 30' },
  curve: { vb: '0 0 90 60', d: 'M4 8 C 30 2, 70 6, 76 44 M66 36 C 70 40, 74 44, 76 50 C 79 45, 82 41, 87 38' },
}

export default function HandArrow({ dir = 'right', className = '', ...rest }) {
  const p = PATHS[dir] || PATHS.right
  return (
    <svg className={`hand-arrow ${className}`} viewBox={p.vb} aria-hidden="true" {...rest}>
      <path d={p.d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
