import { useCallback, useEffect, useRef, useState } from 'react'
import Garment from './Garment.jsx'
import HandArrow from './HandArrow.jsx'
import { go } from '../lib/router.jsx'

/* Perchero interativo.
   Desktop: passe o cursor para girar a peça, clique para abrir; role com
   a roda do mouse, arraste com o mouse ou use as setas.
   Touch: deslize — a peça que para no centro gira sozinha; toque nela
   para abrir. */

const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

const px = (el, v) => parseFloat(getComputedStyle(el).getPropertyValue(v)) || 0

export default function Rack({ products, size = 'lg', hint = true, label = 'Perchero' }) {
  const scroller = useRef(null)
  const [shown, setShown] = useState(products)
  const [leaving, setLeaving] = useState(false)
  const [entering, setEntering] = useState(true)
  const [active, setActive] = useState(null)
  const [touch, setTouch] = useState(isTouch)
  const [isStatic, setStatic] = useState(false)
  const leaveTimer = useRef(0)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const shownRef = useRef(shown)
  shownRef.current = shown
  const activeRef = useRef(active)
  activeRef.current = active

  /* ---- troca de filtro com transição suave ---- */
  const key = products.map((p) => p.id).join(',')
  const firstKey = useRef(key)
  useEffect(() => {
    if (key === firstKey.current) return
    firstKey.current = key
    setLeaving(true)
    setActive(null)
    const t = setTimeout(() => {
      setShown(products)
      setLeaving(false)
      setEntering(true)
      scroller.current?.scrollTo({ left: 0 })
    }, 320)
    return () => clearTimeout(t)
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!entering) return
    const t = setTimeout(() => setEntering(false), 900 + shown.length * 45)
    return () => clearTimeout(t)
  }, [entering, shown.length])

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    const on = () => setTouch(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])

  /* ---- hover (desktop) ---- */
  const onEnter = useCallback(
    (id, fromFocus) => {
      if (touch && !fromFocus) return
      clearTimeout(leaveTimer.current)
      setActive(id)
    },
    [touch]
  )
  const onLeave = useCallback(
    (id) => {
      if (touch) return
      clearTimeout(leaveTimer.current)
      leaveTimer.current = setTimeout(() => setActive((a) => (a === id ? null : a)), 90)
    },
    [touch]
  )

  /* ---- centralizar uma peça (touch) ---- */
  const centerOn = useCallback((index) => {
    const el = scroller.current
    if (!el) return
    const slot = px(el, '--slot')
    const open = px(el, '--slot-active')
    const padL = parseFloat(getComputedStyle(el.firstElementChild).paddingLeft) || 0
    const target = padL + index * slot + open / 2 - el.clientWidth / 2
    el.scrollTo({ left: target, behavior: 'smooth' })
  }, [])

  const onTap = useCallback(
    (e, id) => {
      if (drag.current.moved) {
        e.preventDefault()
        return
      }
      if (touch && active !== id) {
        e.preventDefault()
        setActive(id)
        centerOn(shown.findIndex((p) => p.id === id))
      }
    },
    [touch, active, shown, centerOn]
  )

  /* ---- rolagem: balanço das peças, progresso e peça central no touch ---- */
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let last = el.scrollLeft
    let lastT = performance.now()
    let raf = 0
    let idle = 0
    let sway = 0

    const apply = () => {
      el.style.setProperty('--sway', `${sway.toFixed(2)}deg`)
      const max = el.scrollWidth - el.clientWidth
      el.parentElement.style.setProperty('--p', max > 0 ? (el.scrollLeft / max).toFixed(3) : 0)
      raf = 0
    }

    const onScroll = () => {
      const now = performance.now()
      const dt = Math.max(16, now - lastT)
      const v = (el.scrollLeft - last) / dt // px/ms
      last = el.scrollLeft
      lastT = now
      sway = Math.max(-7, Math.min(7, -v * 4))
      if (!raf) raf = requestAnimationFrame(apply)
      clearTimeout(idle)
      idle = setTimeout(() => {
        sway = 0
        apply()
        if (isTouch()) {
          const mid = el.getBoundingClientRect().left + el.clientWidth / 2
          let best = null
          let bestD = Infinity
          el.querySelectorAll('.g-slot').forEach((s, i) => {
            const r = s.getBoundingClientRect()
            const d = Math.abs(r.left + r.width / 2 - mid)
            if (d < bestD) {
              bestD = d
              best = i
            }
          })
          const id = best != null ? shownRef.current[best]?.id : null
          if (id && activeRef.current !== id) {
            setActive(id)
            centerOn(best)
          }
        }
      }, 140)
    }

    /* roda vertical → deslocamento horizontal enquanto houver perchero */
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      const max = el.scrollWidth - el.clientWidth
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0
      const atEnd = el.scrollLeft >= max - 1 && e.deltaY > 0
      if (atStart || atEnd) return
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: false })
    apply()
    return () => {
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(raf)
      clearTimeout(idle)
    }
  }, [centerOn])

  /* sem rolagem possível → esconde setas e progresso */
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const check = () => setStatic(el.scrollWidth <= el.clientWidth + 2)
    const ro = new ResizeObserver(check)
    ro.observe(el)
    ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [])

  /* no touch, a primeira peça já começa girada */
  useEffect(() => {
    if (touch && shown.length && !entering && !activeRef.current) {
      setActive(shown[0].id)
      centerOn(0)
    }
  }, [touch, shown, entering, centerOn])

  /* ---- arrastar com o mouse ---- */
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { down: true, x: e.clientX, left: scroller.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d.down) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 6) d.moved = true
    if (d.moved) {
      scroller.current.scrollLeft = d.left - dx
      scroller.current.classList.add('is-dragging')
    }
  }
  const endDrag = () => {
    drag.current.down = false
    scroller.current?.classList.remove('is-dragging')
    setTimeout(() => (drag.current.moved = false), 0)
  }

  const step = (dir) => {
    const el = scroller.current
    el.scrollBy({ left: dir * px(el, '--slot') * 5, behavior: 'smooth' })
  }

  const activeIndex = shown.findIndex((p) => p.id === active)

  return (
    <section className={`rack rack-${size}${leaving ? ' is-leaving' : ''}${entering ? ' is-entering' : ''}${isStatic ? ' is-static' : ''}`} aria-label={label}>
      <div className="rack-rail" aria-hidden="true">
        <svg viewBox="0 0 1000 8" preserveAspectRatio="none">
          <path d="M0 4 C 200 3.2, 420 4.8, 600 3.8 S 900 4.6, 1000 4" fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div
        className="rack-scroll"
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && active && touch) go(`#produto-${active}`)
        }}
      >
        <div className="rack-track">
          {shown.map((p, i) => (
            <Garment
              key={p.id}
              product={p}
              index={i}
              active={p.id === active}
              near={activeIndex >= 0 && Math.abs(i - activeIndex) === 1}
              onEnter={onEnter}
              onLeave={onLeave}
              onTap={onTap}
            />
          ))}
          {shown.length === 0 && <p className="rack-empty hand">Nenhuma peça nesta seleção — por enquanto.</p>}
        </div>
      </div>

      <div className="rack-foot">
        <button className="rack-btn" onClick={() => step(-1)} aria-label="Peças anteriores">
          <HandArrow dir="left" />
        </button>
        <div className="rack-progress" aria-hidden="true"><span /></div>
        <button className="rack-btn" onClick={() => step(1)} aria-label="Próximas peças">
          <HandArrow dir="right" />
        </button>
      </div>

      {hint && (
        <p className="rack-hint hand">
          <HandArrow dir="up" className="rack-hint-arrow" />
          <span className="only-hover">passe o cursor pelas peças · clique para ver de perto</span>
          <span className="only-touch">deslize para passar as peças · toque para ver de perto</span>
        </p>
      )}
    </section>
  )
}
