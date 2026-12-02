import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Garment from './Garment.jsx';
import { RACK } from '../config/rack.js';
import { IMAGE_FORMAT } from '../data/catalog.js';
import { brl, capsuleShort, getCapsule, isSoldOut } from '../lib/catalog.js';

// Gerador pseudoaleatório determinístico (mesma "bagunça" a cada carga).
function seeded(i) {
  const x = Math.sin((i + 1) * 9301.7) * 49297.3;
  return x - Math.floor(x) - 0.5; // -0.5 … 0.5
}

function slotWidths(count, active, W) {
  const { rest, neighbor, active: act } = RACK.spacing;
  return Array.from({ length: count }, (_, i) => {
    if (active == null) return rest * W;
    if (i === active) return act * W;
    if (Math.abs(i - active) === 1) return neighbor * W;
    return rest * W;
  });
}

function useGarmentSize(n) {
  const calc = () => {
    const { viewport, min, max } = RACK.garmentHeight;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    let H = Math.min(max, Math.max(min, vh * viewport));
    // No desktop, garantir que o perchero aberto caiba na largura.
    const ratio = IMAGE_FORMAT.width / IMAGE_FORMAT.height;
    const { rest, neighbor, active } = RACK.spacing;
    const [u0, u1] = RACK.bar.usable;
    const openUnits = ((n - 3) * rest + 2 * neighbor + active + 2 * RACK.barOverhang) / (u1 - u0);
    const fitH = (vw * 0.94) / openUnits / ratio;
    if (vw >= 760) H = Math.max(Math.min(H, fitH), 220);
    return { H, W: H * ratio };
  };
  const [size, setSize] = useState(calc);
  useEffect(() => {
    const onResize = () => setSize(calc());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [n]);
  return size;
}

function usePreload(srcs) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all(
      srcs.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            (img.decode ? img.decode() : Promise.resolve()).then(resolve, resolve);
          })
      )
    ).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [srcs.join('|')]);
  return ready;
}

// entries: [{ model, variant }] — uma peça pendurada por modelo.
// onOpen(index): abre o detalhe (clique no desktop, segundo toque no mobile, Enter no teclado).
export default function Rack({ entries, onOpen, onReady }) {
  const count = entries.length;
  const { H, W } = useGarmentSize(count);

  const items = useMemo(
    () =>
      entries.map((e, i) => ({
        ...e,
        capsule: getCapsule(e.model.capsuleId),
        jitter: { rotateY: seeded(i) * 2 * RACK.jitter.rotateY, tilt: seeded(i + 50) * 2 * RACK.jitter.tilt },
      })),
    [entries]
  );

  const srcs = useMemo(
    () => [RACK.bar.src, ...new Set(entries.flatMap((e) => [e.variant.images.profile, e.variant.images.back].filter(Boolean)))],
    [entries]
  );
  const ready = usePreload(srcs);
  useEffect(() => { if (ready) onReady?.(); }, [ready]);

  const [active, setActive] = useState(null);
  const [leaving, setLeaving] = useState(null);
  const [swings, setSwings] = useState(() => Array(count).fill(0));
  const [settling, setSettling] = useState(false);
  const railRef = useRef(null);
  const activeRef = useRef(null);
  const timers = useRef({});

  const reduceMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const widths = useCallback((a) => slotWidths(count, a, W), [count, W]);

  const centers = useCallback(
    (a) => {
      const ws = widths(a);
      const total = ws.reduce((s, w) => s + w, 0);
      let x = -total / 2;
      return ws.map((w) => {
        const c = x + w / 2;
        x += w;
        return c;
      });
    },
    [widths]
  );

  // Troca a peça ativa: calcula o "empurrão" de cada vizinha para o balanço.
  const changeActive = useCallback(
    (next) => {
      const prev = activeRef.current;
      if (next === prev) return;
      activeRef.current = next;
      setActive(next);

      clearTimeout(timers.current.leave);
      if (prev != null) {
        setLeaving(prev);
        timers.current.leave = setTimeout(() => setLeaving(null), RACK.durationMs);
      }

      if (reduceMotion) return;
      const before = centers(prev);
      const after = centers(next);
      const { max, strength } = RACK.swing;
      setSettling(false);
      setSwings(
        before.map((b, i) => {
          if (i === next || i === prev) return 0;
          const d = ((after[i] - b) / W) * strength;
          return Math.max(-max, Math.min(max, d));
        })
      );
      clearTimeout(timers.current.settle);
      timers.current.settle = setTimeout(() => {
        setSettling(true);
        setSwings(Array(count).fill(0));
      }, RACK.durationMs * 0.55);
    },
    [centers, count, W, reduceMotion]
  );

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  // Hover calculado sobre o layout FINAL (não o animado): o deslocamento das
  // peças nunca ativa outra peça sem que o cursor se mova.
  const hitTest = useCallback(
    (clientX, clientY) => {
      const rail = railRef.current;
      if (!rail) return null;
      const r = rail.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const top = r.top + rail.querySelector('.vv-track').offsetTop;
      if (clientY < top - H * 0.04 || clientY > top + H * 0.98) return null;

      const find = (a) => {
        const ws = widths(a);
        const total = ws.reduce((s, w) => s + w, 0);
        let x = cx - total / 2;
        if (clientX < x || clientX > x + total) return null;
        for (let i = 0; i < ws.length; i++) {
          if (clientX < x + ws[i]) return i;
          x += ws[i];
        }
        return null;
      };

      // Ponto fixo: a peça escolhida deve continuar sob o cursor no layout dela.
      let a = activeRef.current;
      for (let k = 0; k < 6; k++) {
        const hit = find(a);
        if (hit === a) return a;
        if (hit == null) return null;
        a = hit;
      }
      return a;
    },
    [widths, H]
  );

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    changeActive(hitTest(e.clientX, e.clientY));
  };
  const onPointerLeave = (e) => {
    if (e.pointerType !== 'mouse') return;
    changeActive(null);
  };

  // Desktop: o hover já girou a peça, o clique abre o detalhe.
  // Touch: primeiro toque gira e mostra as costas; segundo toque abre.
  const onTap = (i) => {
    if (window.matchMedia('(hover: hover)').matches || activeRef.current === i) {
      changeActive(i);
      onOpen?.(i);
      return;
    }
    changeActive(i);
  };
  const onKey = (i, e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      changeActive(i);
      onOpen?.(i);
    } else if (e.key === 'Escape') {
      changeActive(null);
    }
  };

  // Em telas estreitas o perchero rola: começa centralizado.
  useEffect(() => {
    const stage = railRef.current?.parentElement;
    if (stage) stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
  }, [W]);

  // Centraliza a peça ativa quando o perchero rola (telas estreitas).
  useEffect(() => {
    const stage = railRef.current?.parentElement;
    if (!stage || active == null || stage.scrollWidth <= stage.clientWidth) return;
    const railW = railRef.current.offsetWidth;
    const target = railW / 2 + centers(active)[active] - stage.clientWidth / 2;
    stage.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [active, centers, reduceMotion]);

  const restTotal = count * RACK.spacing.rest * W;
  const openTotal = widths(Math.floor(count / 2)).reduce((s, w) => s + w, 0);
  const { bar } = RACK;
  const barLength = (Math.max(openTotal, restTotal) + 2 * RACK.barOverhang * W) / (bar.usable[1] - bar.usable[0]);
  const barHeight = (barLength * bar.height) / bar.width;
  const barTop = W * 0.04;

  // Altura da borda superior do galho num ponto x (px a partir do centro).
  const branchTopAt = (x) => {
    const pts = bar.topProfile;
    const u = Math.min(1, Math.max(0, 0.5 + x / barLength)) * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(u));
    const f = u - i;
    return (pts[i] * (1 - f) + pts[i + 1] * f) * barHeight;
  };
  // O gancho apoia por cima do galho: o centro da curva fica um pouco abaixo da borda.
  const hookSink = 0.0105 * H;
  const slotCenters = centers(active);
  const { anchor } = IMAGE_FORMAT;

  const cssVars = {
    '--W': `${W}px`,
    '--H': `${H}px`,
    '--bar-length': `${barLength}px`,
    '--bar-height': `${barHeight}px`,
    '--bar-top': `${barTop}px`,
    '--anchor-x': `${anchor.x * 100}%`,
    '--anchor-y': `${anchor.y * H}px`,
    '--dur': `${reduceMotion ? 1 : RACK.durationMs}ms`,
    '--fade': `${reduceMotion ? 160 : RACK.durationMs}ms`,
    '--ease': RACK.easing,
    '--rest-angle': `${RACK.restAngle}deg`,
    '--perspective': `${W * RACK.perspective}px`,
    '--settle': `${RACK.swing.settleMs}ms`,
  };

  return (
    <div className="vv-rack" data-ready={ready}>
      <div className="vv-stage" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <div
          className="vv-rail"
          ref={railRef}
          style={cssVars}
          data-settling={settling}
          onClick={(e) => e.target === e.currentTarget && changeActive(null)}
        >
          <img className="vv-bar" src={bar.src} alt="" aria-hidden="true" draggable="false" />
          <div className="vv-track">
            {items.map((it, i) => (
              <Garment
                key={it.model.id}
                index={i}
                images={it.variant.images}
                name={it.model.name}
                meta={it.capsule ? capsuleShort(it.capsule) : ''}
                price={isSoldOut(it.model) ? 'Esgotado' : brl(it.model.price)}
                jitter={it.jitter}
                swing={swings[i] || 0}
                basis={widths(active)[i]}
                drop={branchTopAt(slotCenters[i]) + hookSink}
                state={i === active ? 'active' : i === leaving ? 'leaving' : 'rest'}
                label={`${it.model.name}, ${it.capsule ? capsuleShort(it.capsule) : ''}, ${isSoldOut(it.model) ? 'esgotado' : brl(it.model.price)}`}
                onTap={onTap}
                onKey={onKey}
                onFocus={(idx, e) => e.target.matches(':focus-visible') && changeActive(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
