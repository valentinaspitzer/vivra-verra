import { SITE } from '../data/catalog.js'

/* Logotipo: manuscrito provisório. Para usar o logotipo oficial,
   defina SITE.logoSrc no catálogo. */
export function Logo({ className = '' }) {
  if (SITE.logoSrc) return <img className={`logo ${className}`} src={SITE.logoSrc} alt="Vivra Verra" />
  return (
    <span className={`logo ${className}`} aria-label="Vivra Verra">
      Vivra Verra
    </span>
  )
}

/* Ícones no estilo dos selos do brandbook */
const ICONS = {
  wave: 'M4 26 C 10 18, 16 18, 20 24 C 24 30, 30 30, 36 22 M4 33 C 10 27, 16 27, 20 32 C 24 37, 30 37, 36 30',
  sun: 'M20 12 a8 8 0 1 0 0.01 0 M20 2 V6 M20 34 V38 M2 20 H6 M34 20 H38 M7 7 L10 10 M30 30 L33 33 M33 7 L30 10 M10 30 L7 33',
  shell: 'M6 30 C 6 14, 34 14, 34 30 Z M20 30 L20 16 M13 30 L16 18 M27 30 L24 18 M9 30 L12 22 M31 30 L28 22 M16 30 L18 34 L22 34 L24 30',
  palm: 'M20 36 C 21 28, 21 20, 19 12 M19 12 C 12 8, 6 10, 3 15 M19 12 C 26 7, 33 9, 37 14 M19 12 C 16 5, 10 3, 6 4 M19 12 C 24 4, 30 3, 34 5',
  shaka: 'M10 18 C 6 14, 6 8, 10 9 L16 18 M16 18 L18 30 C 20 36, 28 36, 30 30 L32 20 C 33 16, 29 15, 28 19 M28 19 L26 14 C 25 12, 22 12, 22 15 L22 19 M22 19 C 22 16, 18 15, 18 19 M30 22 L36 10 C 37 7, 34 6, 33 9',
  star: 'M20 4 L23 15 L35 15 L25 22 L29 34 L20 26 L11 34 L15 22 L5 15 L17 15 Z',
}

export function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path d={ICONS[name]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Selo tipo estampilha */
export function Stamp({ icon = 'wave', top, bottom, tone = 'forest', className = '' }) {
  return (
    <div className={`stamp stamp-${tone} ${className}`}>
      <div className="stamp-in">
        {top && <span className="stamp-top">{top}</span>}
        <Icon name={icon} />
        {bottom && <span className="stamp-bottom">{bottom}</span>}
      </div>
    </div>
  )
}

/* Selo circular "Made in Pipa" */
export function RoundSeal({ text = 'Made in Pipa · Feito com propósito · ', className = '' }) {
  return (
    <svg className={`seal ${className}`} viewBox="0 0 120 120" aria-label="Made in Pipa — Feito com propósito">
      <defs>
        <path id="seal-c" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fontSize="9.2" letterSpacing="1.15" fill="currentColor" fontFamily="Hanken Grotesk, sans-serif" fontWeight="700">
        <textPath href="#seal-c">{text.toUpperCase()}</textPath>
      </text>
      <text x="60" y="71" textAnchor="middle" fontSize="34" fill="currentColor" fontFamily="'Just Me Again Down Here', cursive">V</text>
    </svg>
  )
}

/* Espaço reservado para fotografia / ilustração */
export function ImageSlot({ src, caption, ratio = '4/5', className = '', tone }) {
  return (
    <figure className={`slot ${className}`}>
      <div className={`slot-frame${tone ? ` slot-${tone}` : ''}`} style={{ aspectRatio: ratio }}>
        {src ? (
          <img src={src} alt={caption || ''} loading="lazy" />
        ) : (
          <span className="slot-note hand">espaço para imagem</span>
        )}
      </div>
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  )
}

/* Indicador de edição limitada */
export function LimitedBadge({ total, left, compact = false }) {
  const pct = total ? Math.max(0, Math.min(100, (left / total) * 100)) : 0
  return (
    <div className={`limited${compact ? ' is-compact' : ''}`}>
      <div className="limited-row">
        <span className="limited-title">Edição limitada</span>
        <span className="limited-count">
          {left} de {total} peças
        </span>
      </div>
      <div className="limited-bar" aria-hidden="true">
        <span style={{ width: `${pct}%` }} />
      </div>
      {!compact && <span className="limited-note hand">quando acaba, não volta.</span>}
    </div>
  )
}
