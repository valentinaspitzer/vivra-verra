import { useState } from 'react'
import { ColorDots, SizeList } from './Options.jsx'
import { brl, defaultVariant, getVariant, isSoldOut, polaroidBackground, variantStock } from '../lib/catalog.js'
import { useStore } from '../lib/store.jsx'

/* Um modelo apresentado como polaroid / peça de arquivo.
   Uma polaroid = um desenho; as cores trocam a imagem. */
export default function Polaroid({ model, capsule }) {
  const { openProduct } = useStore()
  const [variantId, setVariantId] = useState(() => defaultVariant(model).id)
  const v = getVariant(model, variantId)
  const soldOut = isSoldOut(model)
  const variantOut = variantStock(v) === 0
  const open = () => openProduct(model.id, v.id)

  return (
    <article
      className={`polaroid${soldOut ? ' is-soldout' : ''}`}
      tabIndex={0}
      role="link"
      aria-label={`${model.name}, ${soldOut ? 'esgotado' : brl(model.price)}. Abrir detalhes`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
    >
      <div className="polaroid-photo" style={{ backgroundImage: `url("${polaroidBackground(capsule)}")` }}>
        <img key={v.id} src={v.images.back || v.images.profile} alt={`${model.name}, ${v.name}, costas`} loading="lazy" />
        {soldOut && <span className="polaroid-stamp">Esgotado</span>}
      </div>
      <div className="polaroid-label">
        <div className="pl-row">
          <h3 className="pl-name">{model.name}</h3>
          <span className="pl-price">{soldOut ? 'Esgotado' : brl(model.price)}</span>
        </div>
        <p className="pl-desc">{model.description}</p>
        <div className="pl-row pl-opts">
          <SizeList variant={v} />
          <ColorDots model={model} value={v.id} onChange={setVariantId} label={`Cor de ${model.name}`} />
        </div>
        <span className="pl-color">
          {v.name}
          {!soldOut && variantOut ? ' — esgotada nesta cor' : ''}
        </span>
      </div>
    </article>
  )
}
