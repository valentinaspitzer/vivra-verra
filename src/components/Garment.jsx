import { memo } from 'react'
import { brl, collectionLabel, colorIds, getCollection, productImage } from '../lib/catalog.js'

/* Uma peça pendurada no perchero.
   Camadas (de fora para dentro):
     .g-sway   → balanço causado pelo deslocamento do perchero
     .g-swing  → pequeno balanço de pêndulo ao ser tocada
     .g-turn   → rotação em Y: perfil ⇄ frente
   A imagem é sempre a de frente (PNG transparente); o perfil é obtido
   girando-a em 3D. Se o produto tiver um PNG de perfil, ele é mostrado
   em repouso e dá lugar à frente ao girar. */

const JITTER = [-3, 2, 0, 4, -2, 1, -4, 3]

function Hook() {
  return (
    <svg className="g-hook" viewBox="0 0 40 36" aria-hidden="true">
      <path d="M20 35 V24 C20 20 27 19 27 12 C27 6 22 3 18 4 C14 5 13 9 14 11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Shoulders() {
  return (
    <svg className="g-bar" viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true">
      <path d="M100 2 L10 20 Q4 22 8 24 L192 24 Q196 22 190 20 Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function Garment({ product, index, colorId, active, near, onEnter, onLeave, onTap }) {
  const cid = colorId || colorIds(product)[0]
  const front = productImage(product, cid, 'front')
  const profile = productImage(product, cid, 'profile')
  const col = getCollection(product.collection)

  const cls = ['g-slot']
  if (active) cls.push('is-active')
  if (near) cls.push('is-near')
  if (profile) cls.push('has-profile')

  return (
    <div
      className={cls.join(' ')}
      style={{ '--i': index, '--jit': `${JITTER[index % JITTER.length]}deg`, '--k': 0.75 + (index % 3) * 0.15 }}
      onMouseEnter={() => onEnter(product.id)}
      onMouseLeave={() => onLeave(product.id)}
    >
      <a
        className="g-link"
        href={`#produto-${product.id}`}
        aria-label={`${product.name}, ${col ? collectionLabel(col) : ''}, ${brl(product.price)}`}
        onFocus={() => onEnter(product.id, true)}
        onBlur={() => onLeave(product.id)}
        onClick={(e) => onTap(e, product.id)}
        draggable={false}
      >
        <div className="g-sway">
          <div className="g-swing">
            <Hook />
            {profile && <img className="g-img g-profile" src={profile} alt="" draggable={false} />}
            <div className="g-turn">
              <Shoulders />
              <img className="g-img g-front" src={front} alt="" draggable={false} loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </a>
      <div className="g-label" aria-hidden="true">
        <span className="g-name">{product.name}</span>
        {col && (
          <span className="g-col">
            {col.type === 'edicao' ? `Edição especial — ${col.name}` : `#${col.number} ${col.name}`}
          </span>
        )}
        <span className="g-price">{brl(product.price)}</span>
      </div>
    </div>
  )
}

export default memo(Garment)
