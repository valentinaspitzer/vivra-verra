import { useState } from 'react'
import HandArrow from '../components/HandArrow.jsx'
import { Stamp } from '../components/Brand.jsx'
import { CartLine } from '../components/CartDrawer.jsx'
import { useCart } from '../lib/cart.jsx'
import { brl } from '../lib/catalog.js'

/* Checkout SIMULADO — nenhum pagamento real é processado. */

const PAYMENTS = [
  { id: 'pix', label: 'Pix', note: 'Aprovação imediata (simulada)' },
  { id: 'cartao', label: 'Cartão de crédito', note: 'Até 3× sem juros (simulado)' },
  { id: 'boleto', label: 'Boleto', note: 'Vence em 2 dias úteis (simulado)' },
]

const FIELDS = [
  { id: 'nome', label: 'Nome completo', auto: 'name', req: true, wide: true },
  { id: 'email', label: 'E-mail', type: 'email', auto: 'email', req: true },
  { id: 'tel', label: 'Telefone', type: 'tel', auto: 'tel' },
  { id: 'cep', label: 'CEP', auto: 'postal-code', req: true, mode: 'numeric' },
  { id: 'rua', label: 'Endereço', auto: 'address-line1', req: true, wide: true },
  { id: 'num', label: 'Número', req: true },
  { id: 'comp', label: 'Complemento' },
  { id: 'cidade', label: 'Cidade', auto: 'address-level2', req: true },
  { id: 'uf', label: 'Estado', auto: 'address-level1', req: true },
]

export default function Checkout() {
  const { items, subtotal, shipping, total, clear } = useCart()
  const [form, setForm] = useState({})
  const [pay, setPay] = useState('pix')
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState('form') // form → processing → done
  const [order, setOrder] = useState(null)

  if (step === 'done' && order) {
    return (
      <section className="band page-head done">
        <div className="wrap done-grid">
          <div>
            <p className="hand note-blue">obrigado, {order.name.split(' ')[0]}!</p>
            <h1 className="h1">Pedido confirmado.</h1>
            <p className="lead">
              Seu pedido <strong>{order.id}</strong> foi registrado. Enviamos os detalhes para {order.email} (simulação — nenhum e-mail foi
              enviado).
            </p>
            <p>
              Total: <strong>{brl(order.total)}</strong> · Pagamento: {PAYMENTS.find((p) => p.id === order.pay).label}
            </p>
            <p className="muted-small">Parte desta compra é destinada a projetos sociais. Comprar VIVRA VERRA é apoiar ideias e construir algo melhor.</p>
            <a href="#inicio" className="text-link">
              Voltar ao perchero <HandArrow dir="right" />
            </a>
          </div>
          <Stamp icon="shaka" top="Feito com" bottom="propósito" tone="forest" className="stamp-xl" />
        </div>
      </section>
    )
  }

  if (!items.length) {
    return (
      <section className="band page-head">
        <div className="wrap">
          <p className="hand note-blue">nada por aqui ainda</p>
          <h1 className="h1">Sua sacola está vazia.</h1>
          <a href="#loja" className="text-link">
            Ir para a loja <HandArrow dir="right" />
          </a>
        </div>
      </section>
    )
  }

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: null }))
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    FIELDS.forEach((f) => {
      if (f.req && !String(form[f.id] || '').trim()) errs[f.id] = 'Campo obrigatório'
    })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'E-mail inválido'
    if (form.cep && String(form.cep).replace(/\D/g, '').length !== 8) errs.cep = 'CEP com 8 dígitos'
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStep('processing')
    setTimeout(() => {
      setOrder({ id: `VV-${Date.now().toString().slice(-6)}`, name: form.nome, email: form.email, total, pay })
      clear()
      setStep('done')
      window.scrollTo({ top: 0 })
    }, 1400)
  }

  return (
    <section className="band checkout">
      <div className="wrap">
        <p className="hand note-blue">checkout simulado — nenhum pagamento real</p>
        <h1 className="h1">Finalizar compra</h1>
        <form className="checkout-grid" onSubmit={submit} noValidate>
          <div className="checkout-form">
            <fieldset>
              <legend>1. Contato e entrega</legend>
              <div className="fields">
                {FIELDS.map((f) => (
                  <label key={f.id} className={`field${f.wide ? ' wide' : ''}${errors[f.id] ? ' has-error' : ''}`}>
                    <span>
                      {f.label}
                      {f.req ? ' *' : ''}
                    </span>
                    <input
                      id={`f-${f.id}`}
                      type={f.type || 'text'}
                      autoComplete={f.auto}
                      inputMode={f.mode}
                      value={form[f.id] || ''}
                      onChange={(e) => set(f.id, e.target.value)}
                    />
                    {errors[f.id] && <em>{errors[f.id]}</em>}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>2. Pagamento</legend>
              <div className="pay-opts">
                {PAYMENTS.map((p) => (
                  <label key={p.id} className={`pay${pay === p.id ? ' is-on' : ''}`}>
                    <input type="radio" name="pay" value={p.id} checked={pay === p.id} onChange={() => setPay(p.id)} />
                    <span className="pay-label">{p.label}</span>
                    <span className="pay-note">{p.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="summary">
            <h2 className="h3">Resumo</h2>
            <ul className="lines">
              {items.map((i) => (
                <CartLine key={i.key} item={i} editable={false} />
              ))}
            </ul>
            <div className="sum-row">
              <span>Subtotal</span>
              <span>{brl(subtotal)}</span>
            </div>
            <div className="sum-row">
              <span>Frete</span>
              <span>{shipping ? brl(shipping) : 'Grátis'}</span>
            </div>
            <div className="sum-row total">
              <span>Total</span>
              <strong>{brl(total)}</strong>
            </div>
            <button className="btn btn-block" type="submit" disabled={step === 'processing'}>
              {step === 'processing' ? 'Processando…' : 'Confirmar pedido'}
            </button>
            <p className="muted-small">Embalagem 100% ecológica. Parte de cada venda é destinada a projetos sociais.</p>
          </aside>
        </form>
      </div>
    </section>
  )
}
