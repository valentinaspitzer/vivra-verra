import { useEffect, useState } from 'react'
import { Logo, RoundSeal, Stamp } from './Brand.jsx'
import { useCart } from '../lib/cart.jsx'
import { useRoute } from '../lib/router.jsx'
import { SITE } from '../data/catalog.js'

const NAV = [
  { href: '#loja', label: 'Loja', match: ['loja', 'produto'] },
  { href: '#capsulas', label: 'Cápsulas', match: ['capsulas', 'capsula'] },
  { href: '#edicoes', label: 'Edições especiais', match: ['edicoes', 'edicao'] },
  { href: '#sobre', label: 'Sobre nós', match: ['sobre'] },
]

function BagIcon() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true" className="bag-icon">
      <path d="M6 9.5 L22 9 L23 25 L5 25.4 Z M10 11 C 9.5 4, 18.5 3.5, 18 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function Header() {
  const { count, setOpen } = useCart()
  const route = useRoute()
  const [menu, setMenu] = useState(false)
  const [bump, setBump] = useState(false)

  useEffect(() => setMenu(false), [route])
  useEffect(() => {
    if (!count) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 450)
    return () => clearTimeout(t)
  }, [count])

  return (
    <header className={`header${menu ? ' menu-open' : ''}`}>
      <a href="#inicio" className="header-logo" aria-label="Vivra Verra — início">
        <Logo />
      </a>
      <nav className="nav" aria-label="Principal">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className={n.match.includes(route.name) ? 'is-current' : ''}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button className={`bag${bump ? ' bump' : ''}`} onClick={() => setOpen(true)} aria-label={`Sacola, ${count} ${count === 1 ? 'peça' : 'peças'}`}>
          <BagIcon />
          <span className="bag-count">{count}</span>
        </button>
        <button className="menu-btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu">
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo className="logo-lg" />
          <p>
            Arte para levar no corpo.
            <br />
            Cápsulas criadas junto a artistas.
            <br />
            Feito com propósito.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Rodapé">
          <a href="#loja">Loja</a>
          <a href="#capsulas">Cápsulas</a>
          <a href="#edicoes">Edições especiais</a>
          <a href="#sobre">Sobre nós</a>
        </nav>
        <div className="footer-contact">
          <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
            {SITE.instagram}
          </a>
          <span>Pipa, Rio Grande do Norte</span>
          <span>contato@vivraverra.com</span>
        </div>
        <div className="footer-stamps">
          <RoundSeal />
          <Stamp icon="shaka" top="Feito com" bottom="propósito" tone="ocean" />
        </div>
      </div>
      <div className="footer-bottom">
        <span className="hand">Qui vivra verra.</span>
        <span>© {new Date().getFullYear()} VIVRA VERRA — Designed to disappear.</span>
      </div>
    </footer>
  )
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="modal-veil" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="x-btn" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
