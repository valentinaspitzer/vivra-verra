import { useState } from 'react'
import { Link } from '../lib/router.jsx'
import { CAPSULES } from '../data/catalog.js'
import { capsuleCoverModel, capsulePath, defaultVariant, getArtist, longestWord, polaroidBackground } from '../lib/catalog.js'

/* Capa da cápsula: foto real (cover) ou composição provisória
   com a paisagem da cápsula e as costas do primeiro modelo. */
export function CapsuleCover({ capsule, className = '' }) {
  if (capsule.cover)
    return (
      <div className={`cover ${className}`}>
        <img className="cover-photo" src={capsule.cover} alt="" />
      </div>
    )
  const m = capsuleCoverModel(capsule)
  const v = m && defaultVariant(m)
  return (
    <div className={`cover ${className}`} style={{ backgroundImage: `url("${polaroidBackground(capsule)}")` }}>
      {v && <img className="cover-garment" src={v.images.back} alt="" loading="lazy" />}
    </div>
  )
}

/* Índice editorial: nomes grandes com o número em expoente;
   no desktop, a capa acompanha a cápsula em foco. */
export default function Capsules() {
  const [focus, setFocus] = useState(CAPSULES[0]?.id)
  const current = CAPSULES.find((c) => c.id === focus) || CAPSULES[0]

  return (
    <main className="page capsules" id="conteudo">
      <header className="page-intro">
        <h1 className="eyebrow">Cápsulas</h1>
        <p className="statement">
          Cada cápsula é criada junto a um artista diferente e produzida em edição limitada. Quando acaba, não volta.
        </p>
      </header>

      <div className="cap-index">
        <ol className="cap-list">
          {CAPSULES.map((c) => {
            const a = getArtist(c.artistId)
            return (
              <li key={c.id}>
                <Link
                  to={capsulePath(c)}
                  className={`cap-item${c.id === current.id ? ' is-focus' : ''}`}
                  onMouseEnter={() => setFocus(c.id)}
                  onFocus={() => setFocus(c.id)}
                >
                  <CapsuleCover capsule={c} className="cap-item-cover" />
                  <span className="cap-name" style={{ '--len': longestWord(c.name) }}>
                    {c.name}
                    <sup>{c.number}</sup>
                  </span>
                  <span className="cap-meta">
                    {c.type === 'edicao-especial' ? 'Edição especial · ' : ''}por {a?.name}
                    {c.status === 'esgotada' ? ' · Esgotada' : ''}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
        <div className="cap-preview" aria-hidden="true">
          {CAPSULES.map((c) => (
            <CapsuleCover key={c.id} capsule={c} className={c.id === current.id ? 'is-on' : ''} />
          ))}
        </div>
      </div>
    </main>
  )
}
