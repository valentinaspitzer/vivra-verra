import { useEffect, useRef } from 'react'

/* Painel lateral reutilizável (produto e sacola).
   Fecha com Esc ou clicando fora, prende o foco e devolve ao fechar. */
export default function Sheet({ open, onClose, label, className = '', children, level = 1 }) {
  const panel = useRef(null)
  const lastFocus = useRef(null)

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    const t = setTimeout(() => panel.current?.focus(), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [open, onClose])

  return (
    <div className={`sheet-root${open ? ' is-open' : ''}`} style={{ zIndex: 60 + level * 10 }} aria-hidden={!open}>
      <div className="sheet-veil" onClick={onClose} />
      <aside
        ref={panel}
        className={`sheet ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        inert={open ? undefined : ''}
      >
        {children}
      </aside>
    </div>
  )
}
