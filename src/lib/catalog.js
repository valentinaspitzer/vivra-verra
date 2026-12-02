import { ARTISTS, CAPSULES, COLORS, EDITIONS, PRODUCTS, SIZES } from '../data/catalog.js'
import { placeholder } from '../data/placeholders.js'

export const brl = (n) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n)

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getCapsule = (id) => CAPSULES.find((c) => c.id === id)
export const getEdition = (id) => EDITIONS.find((e) => e.id === id)
export const getArtist = (id) => ARTISTS[id] || ARTISTS.tbd

export function getCollection(ref) {
  if (!ref) return null
  const c = ref.type === 'edicao' ? getEdition(ref.id) : getCapsule(ref.id)
  return c ? { ...c, type: ref.type } : null
}

export const collectionHref = (ref) =>
  ref.type === 'edicao' ? `#edicao-${ref.id}` : `#capsula-${ref.id}`

export const collectionLabel = (col) =>
  col.type === 'edicao' ? `Edição especial ${col.number} — ${col.name}` : `Cápsula #${col.number} — ${col.name}`

export const productsOf = (type, id) =>
  PRODUCTS.filter((p) => p.collection.type === type && (!id || p.collection.id === id))

export const colorIds = (p) => Object.keys(p.colors)
export const colorInfo = (id) => COLORS[id] || { name: id, hex: '#FFFDF6' }

/* Imagem de uma vista: usa o arquivo do catálogo ou o placeholder */
export function productImage(p, colorId, view = 'front') {
  const cid = colorId || colorIds(p)[0]
  const imgs = p.colors[cid]?.images || {}
  const hex = colorInfo(cid).hex
  if (view.startsWith('detail-')) {
    const i = Number(view.split('-')[1])
    return imgs.details?.[i] || placeholder(view, hex)
  }
  if (view === 'profile') return imgs.profile || null
  return imgs[view] || placeholder(view, hex)
}

export const stockOf = (p, colorId, size) => p.colors[colorId]?.stock?.[size] ?? 0

export function remaining(p) {
  return Object.values(p.colors).reduce(
    (t, c) => t + SIZES.reduce((s, z) => s + (c.stock?.[z] || 0), 0),
    0
  )
}

export function collectionRemaining(type, id) {
  return productsOf(type, id).reduce((t, p) => t + remaining(p), 0)
}
