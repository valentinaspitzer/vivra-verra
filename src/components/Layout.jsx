import { useEffect, useState } from 'react'
import { Link, useRouter } from '../lib/router.jsx'
import { useStore } from '../lib/store.jsx'
import { SITE } from '../data/catalog.js'

const NAV = [
  { to: '/', label: 'Loja', n: '01' },
  { to: '/capsulas', label: 'Cápsulas', n: '02' },
  { to: '/sobre-nos', label: 'Sobre nós', n: '03' },
]

export function Logo() {
  if (SITE.logoSrc) return <img className="logo" src={SITE.logoSrc} alt="Vivra Verra" />
  return <span className="logo">Vivra Verra</span>
}

export function Header() {
  const { path } = useRouter()
  const { count, setBagOpen } = useStore()
  const [menu, setMenu] = useState(false)

  useEffect(() => setMenu(false), [path])
  useEffect(() => {
    document.body.classList.toggle('menu-locked', menu)
    if (!menu) return
    const k = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [menu])

  const current = (to) => (to === '/' ? path === '/' : path.startsWith(to))

  return (
    <>
      <header className="header">
        <Link to="/" className="header-logo" aria-label="Vivra Verra — início">
          <Logo />
        </Link>
        <nav className="nav" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} aria-current={current(n.to) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
          <button className="nav-bag" onClick={() => setBagOpen(true)}>
            Sacola <span className="count">({count})</span>
          </button>
        </nav>
        <div className="header-mobile">
          <button className="nav-bag" onClick={() => setBagOpen(true)} aria-label={`Sacola, ${count} itens`}>
            Sacola <span className="count">({count})</span>
          </button>
          <button className="menu-toggle" onClick={() => setMenu(true)} aria-expanded={menu}>
            Menu
          </button>
        </div>
      </header>

      <div className={`menu${menu ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" inert={menu ? undefined : ''}>
        <button className="menu-close" onClick={() => setMenu(false)}>
          Fechar <span aria-hidden="true">×</span>
        </button>
        <nav className="menu-links" aria-label="Menu principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} aria-current={current(n.to) ? 'page' : undefined}>
              {n.label}
              <sup>{n.n}</sup>
            </Link>
          ))}
          <button
            onClick={() => {
              setMenu(false)
              setBagOpen(true)
            }}
          >
            Sacola
            <sup>{String(count).padStart(2, '0')}</sup>
          </button>
        </nav>
        <div className="menu-foot">
          <span className="menu-foot-title">Redes</span>
          <a href={SITE.instagram.url} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <span>{SITE.place}</span>
        </div>
      </div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-row">
        <Logo />
        <p className="footer-line">Arte para vestir. Cápsulas de edição limitada criadas junto a artistas.</p>
      </div>
      <div className="footer-row footer-small">
        <a href={SITE.instagram.url} target="_blank" rel="noreferrer">
          {SITE.instagram.handle}
        </a>
        <span>{SITE.email}</span>
        <span>Made in Pipa</span>
        <span>© {new Date().getFullYear()} Vivra Verra</span>
        <span className="footer-note">Imagens e textos provisórios.</span>
      </div>
    </footer>
  )
}

export function ImageSlot({ src, caption, ratio = '4/5', className = '' }) {
  return (
    <figure className={`slot ${className}`}>
      <div className="slot-frame" style={{ aspectRatio: ratio }}>
        {src ? <img src={src} alt={caption || ''} loading="lazy" /> : <span className="slot-note">Imagem provisória</span>}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
