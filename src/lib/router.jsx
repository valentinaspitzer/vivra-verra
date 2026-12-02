import { createContext, useContext, useEffect, useState } from 'react'

/* Roteador por hash simples: #loja, #capsula-altinha, #produto-semente…
   Usa nomes planos (sem "#/"), compatível com qualquer hospedagem estática. */

const RouteCtx = createContext({ name: 'inicio', param: null })

function parse() {
  const h = decodeURIComponent(window.location.hash.replace(/^#\/?/, '')) || 'inicio'
  const prefixes = ['capsula-', 'edicao-', 'produto-']
  for (const p of prefixes) if (h.startsWith(p)) return { name: p.slice(0, -1), param: h.slice(p.length) }
  return { name: h, param: null }
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const on = () => {
      setRoute(parse())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return <RouteCtx.Provider value={route}>{children}</RouteCtx.Provider>
}

export const useRoute = () => useContext(RouteCtx)

export const go = (href) => {
  window.location.hash = href.replace(/^#/, '')
}
