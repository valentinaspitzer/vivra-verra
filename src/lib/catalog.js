import { ARTISTS, CAPSULES, MODELS, SIZES } from '../data/catalog.js'
import { landscape } from './landscape.js'

export const brl = (n) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n)

export const getCapsule = (id) => CAPSULES.find((c) => c.id === id) || null
export const getArtist = (id) => ARTISTS.find((a) => a.id === id) || null
export const getModel = (id) => MODELS.find((m) => m.id === id) || null
export const modelsOf = (capsuleId) => MODELS.filter((m) => m.capsuleId === capsuleId)
export const getVariant = (model, variantId) =>
  model.variants.find((v) => v.id === variantId) || model.variants[0]

export const capsuleLabel = (c) =>
  c.type === 'edicao-especial' ? `Edição especial ${c.number} — ${c.name}` : `Cápsula #${c.number} — ${c.name}`
export const capsuleShort = (c) => (c.type === 'edicao-especial' ? `Edição ${c.number}` : `#${c.number} ${c.name}`)
export const capsulePath = (c) => `/capsulas/${c.id}`

export const variantStock = (v) => SIZES.reduce((t, s) => t + (v.stock?.[s] || 0), 0)
export const modelStock = (m) => m.variants.reduce((t, v) => t + variantStock(v), 0)
export const isSoldOut = (m) => modelStock(m) === 0
export const sizeStock = (v, size) => v.stock?.[size] || 0

/* Variante exibida por padrão: a primeira que tem estoque */
export const defaultVariant = (m) => m.variants.find((v) => variantStock(v) > 0) || m.variants[0]

/* Galeria do painel: costas, frente, perfil e detalhes (só o que existe) */
export function gallery(v) {
  const g = []
  if (v.images.back) g.push({ src: v.images.back, label: 'Costas', fit: 'contain' })
  g.push({ src: v.images.front, label: 'Frente', fit: 'contain' })
  if (v.images.profile) g.push({ src: v.images.profile, label: 'Perfil', fit: 'contain' })
  v.images.details?.forEach((src, i) => src && g.push({ src, label: `Detalhe ${i + 1}`, fit: 'cover' }))
  return g
}

export const polaroidBackground = (c) => c.polaroidBackground || landscape(c.theme)

export const capsuleCoverModel = (c) => modelsOf(c.id)[0] || null

/* Comprimento da palavra mais longa: ajusta títulos grandes à largura */
export const longestWord = (name) => Math.max(6, ...name.split(/\s+/).map((w) => w.length))
