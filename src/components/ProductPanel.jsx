import { useEffect, useRef, useState } from 'react'
import Sheet from './Sheet.jsx'
import { ColorDots, SizeList } from './Options.jsx'
import { Link } from '../lib/router.jsx'
import { useStore } from '../lib/store.jsx'
import { SIZE_GUIDES } from '../data/catalog.js'
import {
  brl, capsuleLabel, capsulePath, gallery, getCapsule, getModel, getVariant,
  isSoldOut, modelStock, sizeStock, variantStock,
} from '../lib/catalog.js'

function Gallery({ items, name }) {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  useEffect(() => {
    ref.current?.scrollTo({ left: 0 })
    setI(0)
  }, [items])
  const go = (n) => {
    const el = ref.current
    const k = Math.max(0, Math.min(items.length - 1, n))
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' })
  }
  return (
    <div className="gallery">
      <div
        className="gallery-track"
        ref={ref}
        tabIndex={0}
        aria-label="Galeria de imagens"
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(i + 1)
          if (e.key === 'ArrowLeft') go(i - 1)
        }}
      >
        {items.map((g, k) => (
          <figure key={k} className={`gallery-item fit-${g.fit}`}>
            {g.src ? <img src={g.src} alt={`${name} — ${g.label}`} loading={k ? 'lazy' : 'eager'} /> : <span className="slot-note">Foto de frente em breve</span>}
          </figure>
        ))}
      </div>
      <div className="gallery-nav">
        {items.map((g, k) => (
          <button key={k} className={k === i ? 'is-on' : ''} onClick={() => go(k)} aria-label={`Ver ${g.label}`} aria-current={k === i}>
            {g.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ProductPanel() {
  const { product, closeProduct, add, setBagOpen } = useStore()
  const [last, setLast] = useState(product)
  if (product && product !== last) setLast(product)
  const current = product || last
  const model = current ? getModel(current.modelId) : null

  const [variantId, setVariantId] = useState(null)
  const [size, setSize] = useState(null)
  const [added, setAdded] = useState(false)
  const [warn, setWarn] = useState(false)

  useEffect(() => {
    if (!product) return
    setVariantId(product.variantId || getModel(product.modelId)?.variants[0].id)
    setSize(null)
    setAdded(false)
    setWarn(false)
  }, [product])

  if (!model) return <Sheet open={false} onClose={closeProduct} label="Produto" />

  const v = getVariant(model, variantId)
  const capsule = getCapsule(model.capsuleId)
  const left = modelStock(model)
  const soldOut = isSoldOut(model)
  const n = size ? sizeStock(v, size) : null

  const chooseColor = (id) => {
    setVariantId(id)
    setAdded(false)
    const nv = getVariant(model, id)
    if (size && sizeStock(nv, size) === 0) setSize(null)
  }

  const onAdd = () => {
    if (!size) return setWarn(true)
    add(model.id, v.id, size)
    setAdded(true)
  }

  return (
    <Sheet open={!!product} onClose={closeProduct} label={model.name} className="product-sheet" level={1}>
      <div className="sheet-head">
        <span className="sheet-kicker">{capsuleLabel(capsule)}</span>
        <button className="sheet-close" onClick={closeProduct}>
          Fechar <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="sheet-body">
        <Gallery items={gallery(v)} name={model.name} />

        <div className="pp-info">
          <div className="pp-title">
            <h2>{model.name}</h2>
            <span className="pp-price">{brl(model.price)}</span>
          </div>

          <div className="edition">
            <div className="edition-row">
              <span>Edição limitada</span>
              <span>{soldOut ? 'Esgotada' : `restam ${left} de ${model.editionSize} peças`}</span>
            </div>
            <div className="edition-bar" aria-hidden="true">
              <span style={{ width: `${Math.min(100, (left / model.editionSize) * 100)}%` }} />
            </div>
          </div>

          <p className="pp-desc">{model.description}</p>

          <div className="pp-opt">
            <div className="pp-opt-head">
              <span>Cor</span>
              <span>{v.name}</span>
            </div>
            <ColorDots model={model} value={v.id} onChange={chooseColor} size="lg" />
          </div>

          <div className="pp-opt">
            <div className="pp-opt-head">
              <span>Tamanho</span>
              <span>{size || '—'}</span>
            </div>
            <SizeList
              variant={v}
              value={size}
              onChange={(s) => {
                setSize(s)
                setWarn(false)
                setAdded(false)
              }}
            />
            <p className={`pp-stock${warn ? ' is-warn' : ''}`} aria-live="polite">
              {soldOut
                ? 'Esgotado. Esta edição não volta.'
                : variantStock(v) === 0
                ? `Esgotado na cor ${v.name}. Experimente outra cor.`
                : warn
                ? 'Escolha um tamanho.'
                : size == null
                ? 'Selecione um tamanho.'
                : n <= 2
                ? `Últimas ${n} ${n === 1 ? 'unidade' : 'unidades'} no ${size}.`
                : `Disponível no ${size}.`}
            </p>
          </div>

          {added ? (
            <div className="pp-added" role="status">
              <span>Adicionado à sacola.</span>
              <button
                className="btn btn-line"
                onClick={() => {
                  closeProduct()
                  setBagOpen(true)
                }}
              >
                Ver sacola
              </button>
            </div>
          ) : (
            <button className="btn" onClick={onAdd} disabled={soldOut || variantStock(v) === 0}>
              {soldOut ? 'Esgotado' : 'Adicionar à sacola'}
            </button>
          )}

          <details className="pp-guide">
            <summary>Guia de tamanhos</summary>
            <p>{SIZE_GUIDES[model.sizeGuide].note}</p>
            <table>
              <thead>
                <tr>
                  {SIZE_GUIDES[model.sizeGuide].columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDES[model.sizeGuide].rows.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>

          <Link to={capsulePath(capsule)} className="pp-story" onClick={closeProduct}>
            <span>A história da cápsula</span>
            <span aria-hidden="true">→</span>
          </Link>
          {v.placeholder && <p className="pp-note">Imagem provisória: cor simulada a partir da peça lavanda.</p>}
        </div>
      </div>
    </Sheet>
  )
}
