import { useEffect, useState } from 'react'
import Rack from '../components/Rack.jsx'
import HandArrow from '../components/HandArrow.jsx'
import { LimitedBadge } from '../components/Brand.jsx'
import { Modal } from '../components/Layout.jsx'
import NotFound from './NotFound.jsx'
import { DEFAULT_SPECS, SIZES, SIZE_GUIDE } from '../data/catalog.js'
import {
  brl,
  collectionHref,
  collectionLabel,
  colorIds,
  colorInfo,
  getArtist,
  getCollection,
  getProduct,
  productImage,
  productsOf,
  remaining,
  stockOf,
} from '../lib/catalog.js'
import { useCart } from '../lib/cart.jsx'

const VIEWS = [
  { id: 'front', label: 'Frente' },
  { id: 'back', label: 'Costas' },
  { id: 'detail-0', label: 'Detalhe — gola' },
  { id: 'detail-1', label: 'Detalhe — barra' },
]

export function SizeGuide({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Guia de tamanhos">
      <p className="muted-small">{SIZE_GUIDE.fit}</p>
      <table className="size-table">
        <thead>
          <tr>
            {SIZE_GUIDE.columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIZE_GUIDE.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hand note-blue">meça uma camiseta que você ama e compare ↑</p>
    </Modal>
  )
}

export default function Product({ id }) {
  const p = getProduct(id)
  const { add } = useCart()
  const colors = p ? colorIds(p) : []
  const [color, setColor] = useState(colors[0])
  const [size, setSize] = useState(null)
  const [view, setView] = useState('front')
  const [guide, setGuide] = useState(false)
  const [added, setAdded] = useState(false)
  const [warn, setWarn] = useState(false)

  useEffect(() => {
    if (!p) return
    setColor(colorIds(p)[0])
    setSize(null)
    setView('front')
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) return <NotFound />

  const col = getCollection(p.collection)
  const artist = getArtist(col.artist)
  const stock = size ? stockOf(p, color, size) : null
  const totalLeft = remaining(p)
  const editionTotal = Math.max(totalLeft, Math.round(col.editionSize / productsOf(p.collection.type, col.id).length))
  const siblings = productsOf(p.collection.type, col.id)

  const onAdd = () => {
    if (!size) {
      setWarn(true)
      return
    }
    if (!stock) return
    add(p.id, color, size, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="product" style={{ '--accent': col.accent }}>
      <section className="band product-band">
        <div className="wrap product-grid">
          <div className="gallery">
            <div className="gallery-main">
              <img key={view + color} src={productImage(p, color, view)} alt={`${p.name} — ${VIEWS.find((v) => v.id === view)?.label}`} />
              <span className="gallery-tag hand">{VIEWS.find((v) => v.id === view)?.label.toLowerCase()}</span>
            </div>
            <div className="thumbs" role="tablist" aria-label="Vistas da peça">
              {VIEWS.map((v) => (
                <button key={v.id} role="tab" aria-selected={view === v.id} className={view === v.id ? 'is-on' : ''} onClick={() => setView(v.id)}>
                  <img src={productImage(p, color, v.id)} alt="" />
                  <span>{v.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="buy">
            <a href={collectionHref(p.collection)} className="back-link">
              <HandArrow dir="left" /> {collectionLabel(col)}
            </a>
            <h1 className="h1">{p.name}</h1>
            <p className="buy-artist">
              por {artist.handle || artist.name}
            </p>
            <p className="buy-price">{brl(p.price)}</p>

            <LimitedBadge total={editionTotal} left={totalLeft} compact />

            <div className="opt">
              <div className="opt-head">
                <span>Cor</span>
                <span className="opt-value">{colorInfo(color).name}</span>
              </div>
              <div className="swatches">
                {colors.map((c) => (
                  <button
                    key={c}
                    className={`swatch${c === color ? ' is-on' : ''}`}
                    style={{ '--sw': colorInfo(c).hex }}
                    onClick={() => setColor(c)}
                    aria-label={colorInfo(c).name}
                    aria-pressed={c === color}
                  />
                ))}
              </div>
            </div>

            <div className="opt">
              <div className="opt-head">
                <span>Tamanho</span>
                <button className="link-btn" onClick={() => setGuide(true)}>
                  Guia de tamanhos
                </button>
              </div>
              <div className="sizes">
                {SIZES.map((z) => {
                  const n = stockOf(p, color, z)
                  return (
                    <button
                      key={z}
                      className={`size${z === size ? ' is-on' : ''}${n === 0 ? ' is-out' : ''}`}
                      onClick={() => {
                        setSize(z)
                        setWarn(false)
                      }}
                      disabled={n === 0}
                      aria-pressed={z === size}
                      aria-label={`${z}${n === 0 ? ', esgotado' : ''}`}
                    >
                      {z}
                    </button>
                  )
                })}
              </div>
              <p className={`stock-line${warn ? ' is-warn' : ''}`} aria-live="polite">
                {warn
                  ? 'Escolha um tamanho.'
                  : size == null
                  ? `${totalLeft} peças restantes nesta edição`
                  : stock === 0
                  ? 'Esgotado neste tamanho.'
                  : stock <= 2
                  ? `Últimas ${stock} unidades no ${size}.`
                  : `Em estoque · ${stock} unidades no ${size}.`}
              </p>
            </div>

            <button className={`btn btn-block${added ? ' is-done' : ''}`} onClick={onAdd} disabled={totalLeft === 0}>
              {totalLeft === 0 ? 'Esgotado' : added ? 'Adicionado ✓' : 'Adicionar à sacola'}
            </button>

            <div className="desc">
              <p>{p.description}</p>
              <dl className="specs">
                {(p.specs || DEFAULT_SPECS).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <a href={collectionHref(p.collection)} className="story-link">
              <span className="hand">this is not just a t-shirt</span>
              <span className="text-link">
                Conheça a história da {col.type === 'edicao' ? 'edição' : 'cápsula'} <HandArrow dir="right" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {siblings.length > 1 && (
        <section className="stage stage-col">
          <div className="stage-head wrap">
            <div className="stage-title">
              <h2 className="h2">Mais da {col.type === 'edicao' ? 'edição' : 'cápsula'} {col.name}</h2>
            </div>
          </div>
          <Rack products={siblings} size="sm" hint={false} label={`Perchero — ${col.name}`} />
        </section>
      )}

      <SizeGuide open={guide} onClose={() => setGuide(false)} />
    </article>
  )
}
