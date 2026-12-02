/* Paisagens provisórias (SVG) para o fundo das polaroids e capas.
   Formas planas, sem gradientes. Substitua por fotografias reais
   preenchendo `polaroidBackground` / `cover` na cápsula. */

function mix(a, b, t) {
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16))
  const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16))
  return '#' + pa.map((x, i) => Math.round(x + (pb[i] - x) * t).toString(16).padStart(2, '0')).join('')
}

const SHAPES = {
  praia: (s, g) => `
    <circle cx="300" cy="300" r="34" fill="${mix(s, '#ffffff', 0.45)}"/>
    <rect x="0" y="372" width="400" height="30" fill="${mix(s, '#8BABBF', 0.55)}"/>
    <rect x="0" y="384" width="400" height="6" fill="${mix(s, '#ffffff', 0.5)}" opacity=".7"/>
    <path d="M0 404 C 90 392 170 398 250 402 S 360 410 400 404 V500 H0Z" fill="${g}"/>
    <path d="M0 440 C 120 430 230 446 400 436 V500 H0Z" fill="${mix(g, '#ffffff', 0.18)}"/>`,
  montanha: (s, g) => `
    <path d="M0 360 L60 318 L110 344 L170 286 L230 336 L290 300 L350 330 L400 312 V500 H0Z" fill="${mix(g, s, 0.55)}"/>
    <path d="M0 400 L70 352 L130 384 L200 330 L270 382 L330 350 L400 376 V500 H0Z" fill="${mix(g, s, 0.25)}"/>
    <path d="M0 436 C 80 420 150 432 220 424 S 340 430 400 420 V500 H0Z" fill="${g}"/>`,
  mar: (s, g) => `
    <path d="M0 380 C 50 370 90 390 140 380 S 230 370 280 382 S 360 392 400 380 V500 H0Z" fill="${mix(g, s, 0.45)}"/>
    <path d="M0 412 C 60 398 110 420 170 408 S 270 398 320 414 S 380 420 400 410 V500 H0Z" fill="${g}"/>
    <path d="M230 408 C 250 380 290 378 304 400 C 290 392 272 396 268 412 Z" fill="${mix(s, '#ffffff', 0.6)}"/>
    <path d="M0 452 C 90 440 190 458 280 446 S 380 450 400 448 V500 H0Z" fill="${mix(g, '#052520', 0.18)}"/>`,
}

const cache = new Map()
export function landscape({ sky, ground, landscape: kind = 'praia' }) {
  const key = sky + ground + kind
  if (cache.has(key)) return cache.get(key)
  const shape = (SHAPES[kind] || SHAPES.praia)(sky, ground)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice"><rect width="400" height="500" fill="${sky}"/>${shape}</svg>`
  const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  cache.set(key, uri)
  return uri
}
