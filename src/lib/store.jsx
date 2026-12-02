import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getModel, getVariant, sizeStock } from './catalog.js'
import { SITE } from '../data/catalog.js'

/* Estado global: sacola (com localStorage), painel do produto e menu. */

const KEY = 'vivra-verra:sacola'
const Ctx = createContext(null)

function loadBag() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw)
      ? raw.filter((i) => {
          const m = getModel(i.modelId)
          return m && m.variants.some((v) => v.id === i.variantId)
        })
      : []
  } catch {
    return []
  }
}

export function StoreProvider({ children }) {
  const [items, setItems] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [product, setProduct] = useState(null) // { modelId, variantId }

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* sem armazenamento: a sacola segue só em memória */
    }
  }, [items])

  const max = (i) => sizeStock(getVariant(getModel(i.modelId), i.variantId), i.size)

  const add = useCallback((modelId, variantId, size) => {
    const key = `${modelId}|${variantId}|${size}`
    setItems((list) => {
      const limit = sizeStock(getVariant(getModel(modelId), variantId), size)
      const found = list.find((i) => i.key === key)
      if (found) return list.map((i) => (i.key === key ? { ...i, qty: Math.min(limit, i.qty + 1) } : i))
      return [...list, { key, modelId, variantId, size, qty: 1 }]
    })
  }, [])

  const setQty = useCallback((key, qty) => {
    setItems((list) =>
      list.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(max(i), qty)) } : i))
    )
  }, [])

  const remove = useCallback((key) => setItems((l) => l.filter((i) => i.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])

  const openProduct = useCallback((modelId, variantId) => setProduct({ modelId, variantId }), [])
  const closeProduct = useCallback(() => setProduct(null), [])

  const value = useMemo(() => {
    const count = items.reduce((t, i) => t + i.qty, 0)
    const subtotal = items.reduce((t, i) => t + i.qty * getModel(i.modelId).price, 0)
    const shipping = subtotal === 0 || subtotal >= SITE.shipping.freeFrom ? 0 : SITE.shipping.price
    return {
      items, count, subtotal, shipping, total: subtotal + shipping,
      add, setQty, remove, clear, maxQty: max,
      bagOpen, setBagOpen, product, openProduct, closeProduct,
    }
  }, [items, bagOpen, product, add, setQty, remove, clear, openProduct, closeProduct])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
