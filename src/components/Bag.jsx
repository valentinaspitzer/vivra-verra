import { useEffect, useState } from 'react'
import Sheet from './Sheet.jsx'
import { useStore } from '../lib/store.jsx'
import { brl, capsuleShort, getCapsule, getModel, getVariant } from '../lib/catalog.js'
import { SITE } from '../data/catalog.js'

/* Sacola lateral + checkout SIMULADO (nenhum pagamento real). */

const FIELDS = [
  { id: 'nome', label: 'Nome completo', auto: 'name', wide: true },
  { id: 'email', label: 'E-mail', type: 'email', auto: 'email', wide: true },
  { id: 'cep', label: 'CEP', auto: 'postal-code', mode: 'numeric' },
  { id: 'numero', label: 'Número' },
  { id: 'endereco', label: 'Endereço', auto: 'address-line1', wide: true },
  { id: 'cidade', label: 'Cidade / UF', auto: 'address-level2', wide: true },
]
const PAY = ['Pix', 'Cartão de crédito', 'Boleto']

function Line({ item }) {
  const { setQty, remove, maxQty, openProduct, setBagOpen } = useStore()
  const m = getModel(item.modelId)
  const v = getVariant(m, item.variantId)
  const c = getCapsule(m.capsuleId)
  return (
    <li className="line">
      <button
        className="line-img"
        onClick={() => {
          setBagOpen(false)
          openProduct(m.id, v.id)
        }}
        aria-label={`Ver ${m.name}`}
      >
        <img src={v.images.back || v.images.profile} alt="" />
      </button>
      <div className="line-info">
        <div className="line-top">
          <span className="line-name">{m.name}</span>
          <span className="line-price">{brl(m.price * item.qty)}</span>
        </div>
        <span className="line-meta">{capsuleShort(c)}</span>
        <span className="line-meta">
          {v.name} · {item.size}
        </span>
        <div className="line-actions">
          <div className="qty" role="group" aria-label={`Quantidade de ${m.name}`}>
            <button onClick={() => setQty(item.key, item.qty - 1)} disabled={item.qty <= 1} aria-label="Diminuir">
              −
            </button>
            <span aria-live="polite">{item.qty}</span>
            <button onClick={() => setQty(item.key, item.qty + 1)} disabled={item.qty >= maxQty(item)} aria-label="Aumentar">
              +
            </button>
          </div>
          <button className="text-btn" onClick={() => remove(item.key)}>
            Remover
          </button>
        </div>
      </div>
    </li>
  )
}

export default function Bag() {
  const { items, count, subtotal, shipping, total, bagOpen, setBagOpen, clear } = useStore()
  const [step, setStep] = useState('bag')
  const [form, setForm] = useState({})
  const [pay, setPay] = useState(PAY[0])
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  useEffect(() => {
    if (bagOpen && step === 'done') {
      setStep('bag')
      setOrder(null)
    }
  }, [bagOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    setBagOpen(false)
    if (step === 'checkout') setStep('bag')
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    FIELDS.forEach((f) => {
      if (!String(form[f.id] || '').trim()) errs[f.id] = 'Obrigatório'
    })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'E-mail inválido'
    if (form.cep && String(form.cep).replace(/\D/g, '').length !== 8) errs.cep = '8 dígitos'
    setErrors(errs)
    if (Object.keys(errs).length) return document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
    setOrder({ id: `VV-${String(Date.now()).slice(-6)}`, name: form.nome.split(' ')[0], total, pay })
    clear()
    setStep('done')
  }

  const missing = SITE.shipping.freeFrom - subtotal

  return (
    <Sheet open={bagOpen} onClose={close} label="Sacola" className="bag-sheet" level={2}>
      <div className="sheet-head">
        <span className="sheet-kicker">
          {step === 'checkout' ? 'Finalizar compra' : step === 'done' ? 'Pedido' : `Sacola (${count})`}
        </span>
        <button className="sheet-close" onClick={close}>
          Fechar <span aria-hidden="true">×</span>
        </button>
      </div>

      {step === 'done' && order ? (
        <div className="sheet-body bag-done">
          <p className="hand">obrigado, {order.name}!</p>
          <h2>Pedido {order.id} confirmado.</h2>
          <p>
            Total {brl(order.total)} · {order.pay}
          </p>
          <p className="muted">Checkout simulado: nenhum pagamento foi processado e nenhum e-mail foi enviado.</p>
          <button className="btn" onClick={close}>
            Continuar comprando
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="sheet-body bag-empty">
          <p className="hand">sua sacola está vazia</p>
          <p className="muted">Cada peça faz parte de uma edição limitada. Quando acaba, não volta.</p>
          <button className="btn btn-line" onClick={close}>
            Continuar comprando
          </button>
        </div>
      ) : step === 'checkout' ? (
        <form className="sheet-body checkout" onSubmit={submit} noValidate>
          <p className="muted">Checkout simulado — nenhum pagamento real.</p>
          <fieldset>
            <legend>Entrega</legend>
            <div className="fields">
              {FIELDS.map((f) => (
                <label key={f.id} className={`field${f.wide ? ' wide' : ''}${errors[f.id] ? ' has-error' : ''}`}>
                  <span>{f.label}</span>
                  <input
                    id={`f-${f.id}`}
                    type={f.type || 'text'}
                    autoComplete={f.auto}
                    inputMode={f.mode}
                    value={form[f.id] || ''}
                    onChange={(e) => {
                      setForm({ ...form, [f.id]: e.target.value })
                      if (errors[f.id]) setErrors({ ...errors, [f.id]: null })
                    }}
                  />
                  {errors[f.id] && <em>{errors[f.id]}</em>}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Pagamento</legend>
            <div className="pay">
              {PAY.map((p) => (
                <label key={p} className={pay === p ? 'is-on' : ''}>
                  <input type="radio" name="pay" checked={pay === p} onChange={() => setPay(p)} />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="bag-foot">
            <div className="sum">
              <span>Total</span>
              <strong>{brl(total)}</strong>
            </div>
            <button className="btn" type="submit">
              Confirmar pedido
            </button>
            <button className="text-btn center" type="button" onClick={() => setStep('bag')}>
              Voltar à sacola
            </button>
          </div>
        </form>
      ) : (
        <>
          <ul className="sheet-body lines">
            {items.map((i) => (
              <Line key={i.key} item={i} />
            ))}
          </ul>
          <div className="bag-foot">
            <div className="sum">
              <span>Subtotal</span>
              <strong>{brl(subtotal)}</strong>
            </div>
            <div className="sum muted">
              <span>Frete</span>
              <span>{shipping ? brl(shipping) : 'Grátis'}</span>
            </div>
            {missing > 0 && <p className="hand ship-note">faltam {brl(missing)} para o frete grátis</p>}
            <button className="btn" onClick={() => setStep('checkout')}>
              Finalizar compra
            </button>
            <button className="text-btn center" onClick={close}>
              Continuar comprando
            </button>
          </div>
        </>
      )}
    </Sheet>
  )
}
