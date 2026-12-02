import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, stockOf } from './catalog.js'
import { SITE } from '../data/catalog.js'

const KEY = 'vivra-verra:sacola'
const CartCtx = createContext(null)

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((i) => getProduct(i.productId)) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* armazenamento indisponível: a sacola segue em memória */
    }
  }, [items])

  const add = useCallback((productId, color, size, qty = 1) => {
    const p = getProduct(productId)
    const max = stockOf(p, color, size)
    setItems((list) => {
      const key = `${productId}|${color}|${size}`
      const found = list.find((i) => i.key === key)
      if (found) return list.map((i) => (i.key === key ? { ...i, qty: Math.min(max, i.qty + qty) } : i))
      return [...list, { key, productId, color, size, qty: Math.min(max, qty) }]
    })
    setOpen(true)
  }, [])

  const setQty = useCallback((key, qty) => {
    setItems((list) =>
      list
        .map((i) => {
          if (i.key !== key) return i
          const max = stockOf(getProduct(i.productId), i.color, i.size)
          return { ...i, qty: Math.max(0, Math.min(max, qty)) }
        })
        .filter((i) => i.qty > 0)
    )
  }, [])

  const remove = useCallback((key) => setItems((l) => l.filter((i) => i.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(() => {
    const count = items.reduce((t, i) => t + i.qty, 0)
    const subtotal = items.reduce((t, i) => t + i.qty * getProduct(i.productId).price, 0)
    const shipping = subtotal === 0 || subtotal >= SITE.freeShippingFrom ? 0 : SITE.shippingPrice
    return { items, count, subtotal, shipping, total: subtotal + shipping, add, setQty, remove, clear, open, setOpen }
  }, [items, open, add, setQty, remove, clear])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)
