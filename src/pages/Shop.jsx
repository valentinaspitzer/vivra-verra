import { useMemo, useState } from 'react'
import Rack from '../components/Rack.jsx'
import CapsuleFilter from '../components/CapsuleFilter.jsx'
import HandArrow from '../components/HandArrow.jsx'
import { Icon, RoundSeal, Stamp, ImageSlot } from '../components/Brand.jsx'
import { CAPSULES, PRODUCTS } from '../data/catalog.js'
import { brl, collectionRemaining, getArtist, getCollection, remaining } from '../lib/catalog.js'

/* Lista editorial de peças (não são cards) */
export function PieceIndex({ products, title = 'Índice de peças' }) {
  return (
    <section className="band index-band">
      <div className="wrap">
        <div className="index-head">
          <h2 className="h2">{title}</h2>
          <span className="hand note-blue">{products.length} peças · cada uma numerada</span>
        </div>
        <ol className="piece-index">
          {products.map((p, i) => {
            const col = getCollection(p.collection)
            const left = remaining(p)
            return (
              <li key={p.id}>
                <a href={`#produto-${p.id}`}>
                  <span className="pi-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pi-name">{p.name}</span>
                  <span className="pi-col">
                    {col.type === 'edicao' ? `Edição especial — ${col.name}` : `#${col.number} ${col.name}`}
                  </span>
                  <span className={`pi-stock${left < 10 ? ' is-low' : ''}`}>{left === 0 ? 'Esgotada' : `${left} restantes`}</span>
                  <span className="pi-price">{brl(p.price)}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function RackStage({ title, note, initial = 'todas' }) {
  const [filter, setFilter] = useState(initial)
  const products = useMemo(
    () => PRODUCTS.filter((p) => p.collection.type === 'capsula' && (filter === 'todas' || p.collection.id === filter)),
    [filter]
  )
  const cap = CAPSULES.find((c) => c.id === filter)
  return (
    <section className="stage">
      <div className="stage-head wrap">
        <div className="stage-title">
          <h1 className="h1">{title}</h1>
          {note && (
            <p className="stage-note hand">
              {note}
              <HandArrow dir="curve" className="stage-note-arrow" />
            </p>
          )}
        </div>
        <CapsuleFilter value={filter} onChange={setFilter} />
      </div>
      <Rack products={products} label="Perchero da loja" />
      <div className="wrap stage-sub">
        {cap ? (
          <a href={`#capsula-${cap.id}`} className="text-link">
            Conheça a história da cápsula #{cap.number} — {cap.name} <HandArrow dir="right" />
          </a>
        ) : (
          <span className="muted-small">{products.length} peças em {CAPSULES.length} cápsulas</span>
        )}
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <RackStage title="Passe a mão pelas peças." note="cada uma é parte de uma edição" />

      <section className="band band-deep manifesto">
        <div className="wrap manifesto-grid">
          <div>
            <p className="hand manifesto-hand">[this is not just a t-shirt]</p>
            <h2 className="h2 light">Cada cápsula é uma história. Cada artista, uma nova visão. Cada peça, parte de uma edição.</h2>
          </div>
          <div className="manifesto-side">
            <p>
              Nós conectamos artistas e ideias para criar edições limitadas de design para vestir. Produzimos pouco. Com intenção. Para que cada peça
              tenha significado.
            </p>
            <a href="#sobre" className="text-link light">
              Sobre a VIVRA VERRA <HandArrow dir="right" />
            </a>
          </div>
          <RoundSeal className="manifesto-seal" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="index-head">
            <h2 className="h2">Cápsulas</h2>
            <a href="#capsulas" className="text-link">
              Ver todas <HandArrow dir="right" />
            </a>
          </div>
          <div className="cap-strip">
            {CAPSULES.map((c) => (
              <a key={c.id} href={`#capsula-${c.id}`} className="cap-strip-item">
                <ImageSlot src={c.hero.src} caption={null} ratio="4/5" tone={c.id} />
                <span className="cap-num" style={{ color: c.accent }}>#{c.number}</span>
                <span className="cap-name">{c.name}</span>
                <span className="cap-meta">
                  por {getArtist(c.artist).name} · {collectionRemaining('capsula', c.id)} de {c.editionSize} peças
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-sand values">
        <div className="wrap values-grid">
          <Stamp icon="wave" top="Edição" bottom="limitada" tone="ocean" />
          <p>
            <strong>Quando acaba, não volta.</strong> Cada desenho existe em quantidade definida.
          </p>
          <Stamp icon="sun" top="Made in" bottom="Pipa" tone="forest" />
          <p>
            <strong>Nascida em Pipa, Brasil,</strong> com raízes argentinas.
          </p>
          <Stamp icon="shell" top="Feito com" bottom="propósito" tone="sky" />
          <p>
            <strong>Parte de cada venda</strong> é destinada a projetos sociais.
          </p>
        </div>
      </section>
    </>
  )
}

export function Shop() {
  const all = PRODUCTS.filter((p) => p.collection.type === 'capsula')
  return (
    <>
      <RackStage title="Loja" note="passe, gire, escolha" />
      <PieceIndex products={all} />
      <section className="band band-sand">
        <div className="wrap split-cta">
          <Icon name="star" className="cta-icon" />
          <p className="h3">Procurando colaborações com outras marcas e projetos?</p>
          <a href="#edicoes" className="text-link">
            Edições especiais <HandArrow dir="right" />
          </a>
        </div>
      </section>
    </>
  )
}
