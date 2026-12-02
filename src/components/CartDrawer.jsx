import { useEffect, useRef } from 'react'
import { useCart } from '../lib/cart.jsx'
import { brl, colorInfo, getCollection, getProduct, productImage, stockOf } from '../lib/catalog.js'
import { SITE } from '../data/catalog.js'
import { go } from '../lib/router.jsx'
import HandArrow from './HandArrow.jsx'

export function QtyStepper({ value, max, onChange, label }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button onClick={() => onChange(value - 1)} aria-label="Diminuir">−</button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar">+</button>
    </div>
  )
}

export function CartLine({ item, editable = true }) {
  const { setQty, remove } = useCart()
  const p = getProduct(item.productId)
  const col = getCollection(p.collection)
  const max = stockOf(p, item.color, item.size)
  return (
    <li className="line">
      <a href={`#produto-${p.id}`} className="line-img">
        <img src={productImage(p, item.color, 'front')} alt="" />
      </a>
      <div className="line-info">
        <a href={`#produto-${p.id}`} className="line-name">{p.name}</a>
        <span className="line-col">{col.type === 'edicao' ? `Edição especial — ${col.name}` : `#${col.number} ${col.name}`}</span>
        <span className="line-opts">
          Cor: {colorInfo(item.color).name} · Tamanho: {item.size}
        </span>
        {editable ? (
          <div className="line-actions">
            <QtyStepper value={item.qty} max={max} onChange={(q) => setQty(item.key, q)} label={`Quantidade de ${p.name}`} />
            <button className="link-btn" onClick={() => remove(item.key)}>Remover</button>
          </div>
        ) : (
          <span className="line-opts">Qtd.: {item.qty}</span>
        )}
      </div>
      <span className="line-price">{brl(p.price * item.qty)}</span>
    </li>
  )
}

export default function CartDrawer() {
  const { items, open, setOpen, subtotal, shipping, count } = useCart()
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    document.body.classList.add('no-scroll')
    panel.current?.focus()
    return () => {
      window.removeEventListener('keydown', k)
      document.body.classList.remove('no-scroll')
    }
  }, [open, setOpen])

  const missing = SITE.freeShippingFrom - subtotal

  return (
    <div className={`drawer-root${open ? ' is-open' : ''}`} aria-hidden={!open}>
      <div className="drawer-veil" onClick={() => setOpen(false)} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Sacola" tabIndex={-1} ref={panel}>
        <div className="drawer-head">
          <h2>
            Sacola <span className="drawer-count">({count})</span>
          </h2>
          <button className="x-btn" onClick={() => setOpen(false)} aria-label="Fechar sacola">×</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="hand big-hand">sua sacola está vazia…</p>
            <p>Cada peça é parte de uma edição. Quando acaba, não volta.</p>
            <a href="#loja" className="text-link" onClick={() => setOpen(false)}>
              Ir para o perchero <HandArrow dir="right" />
            </a>
          </div>
        ) : (
          <>
            <ul className="lines">
              {items.map((i) => (
                <CartLine key={i.key} item={i} />
              ))}
            </ul>
            <div className="drawer-foot">
              <p className="ship-note hand">
                {missing > 0 ? `faltam ${brl(missing)} para o frete grátis` : 'frete grátis garantido ✓'}
              </p>
              <div className="sum-row">
                <span>Subtotal</span>
                <strong>{brl(subtotal)}</strong>
              </div>
              <div className="sum-row muted">
                <span>Frete</span>
                <span>{shipping ? brl(shipping) : 'Grátis'}</span>
              </div>
              <button
                className="btn btn-block"
                onClick={() => {
                  setOpen(false)
                  go('#checkout')
                }}
              >
                Finalizar compra
              </button>
              <button className="link-btn center" onClick={() => setOpen(false)}>Continuar olhando</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
