import { useMemo } from 'react'
import Rack from '../components/Rack.jsx'
import { MODELS } from '../data/catalog.js'
import { defaultVariant } from '../lib/catalog.js'
import { useStore } from '../lib/store.jsx'

/* Loja: o perchero é a página. Uma peça por modelo, na cor disponível. */
export default function Home() {
  const { openProduct } = useStore()
  const entries = useMemo(() => MODELS.map((m) => ({ model: m, variant: defaultVariant(m) })), [])

  return (
    <main className="home" id="conteudo">
      <h1 className="sr-only">Vivra Verra — Loja</h1>
      <Rack entries={entries} onOpen={(i) => openProduct(entries[i].model.id, entries[i].variant.id)} />
      <p className="home-hint">
        <span className="only-hover">Passe o cursor pelas peças · clique para ver</span>
        <span className="only-touch">Toque para girar · toque de novo para ver</span>
      </p>
    </main>
  )
}
