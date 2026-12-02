import { SIZES } from '../data/catalog.js'
import { sizeStock } from '../lib/catalog.js'

/* Círculos de cor */
export function ColorDots({ model, value, onChange, size = 'sm', label = 'Cor' }) {
  return (
    <div className={`dots dots-${size}`} role="radiogroup" aria-label={label}>
      {model.variants.map((v) => (
        <button
          key={v.id}
          type="button"
          role="radio"
          aria-checked={v.id === value}
          aria-label={v.name}
          title={v.name}
          className={`dot${v.id === value ? ' is-on' : ''}`}
          style={{ '--c': v.hex }}
          onClick={(e) => {
            e.stopPropagation()
            onChange(v.id)
          }}
        />
      ))}
    </div>
  )
}

/* Tamanhos: só leitura (polaroid) ou selecionáveis (painel) */
export function SizeList({ variant, value, onChange }) {
  const selectable = typeof onChange === 'function'
  return (
    <div className={`sizes${selectable ? ' is-selectable' : ''}`} role={selectable ? 'radiogroup' : undefined} aria-label="Tamanho">
      {SIZES.map((s) => {
        const n = sizeStock(variant, s)
        const out = n === 0
        if (!selectable)
          return (
            <span key={s} className={`size-tag${out ? ' is-out' : ''}`} aria-label={`${s}${out ? ' esgotado' : ''}`}>
              {s}
            </span>
          )
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={value === s}
            aria-label={`${s}${out ? ', esgotado' : ''}`}
            className={`size-btn${value === s ? ' is-on' : ''}${out ? ' is-out' : ''}`}
            disabled={out}
            onClick={() => onChange(s)}
          >
            {s}
          </button>
        )
      })}
    </div>
  )
}
