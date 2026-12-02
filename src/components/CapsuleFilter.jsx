import { CAPSULES } from '../data/catalog.js'

/* Filtro de cápsulas do perchero */
export default function CapsuleFilter({ value, onChange }) {
  const opts = [{ id: 'todas', label: 'Todas' }, ...CAPSULES.map((c) => ({ id: c.id, label: `#${c.number} — ${c.filterLabel}` }))]
  return (
    <div className="filter" role="tablist" aria-label="Filtrar por cápsula">
      {opts.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={value === o.id}
          className={value === o.id ? 'is-on' : ''}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
