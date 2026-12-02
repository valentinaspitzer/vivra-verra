/* Placeholders desenhados das remeras (SVG → data URI).
   São usados automaticamente quando a imagem do catálogo é `null`.
   Mesma proporção dos PNGs finais: 300 × 340. */

const INK = '#052520'

function shirt(fill, back) {
  const neck = back ? 'C138 31 162 31 180 22' : 'C128 50 172 50 180 22'
  return `
  <path d="M120 22 ${neck} L222 34 L278 92 L248 122 L216 102 L214 326 Q150 333 86 326 L84 102 L52 122 L22 92 L78 34 Z"
    fill="${fill}" stroke="${INK}" stroke-opacity=".32" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M190 120 C205 170 206 250 214 326 Q190 330 168 331 C186 260 184 180 190 120 Z" fill="${INK}" opacity=".035"/>
  <path d="M120 22 ${neck}" fill="none" stroke="${INK}" stroke-opacity=".22" stroke-width="5"/>
  <path d="M84 102 C 92 150 90 220 92 300" fill="none" stroke="${INK}" stroke-opacity=".07" stroke-width="1.2"/>
  <path d="M216 102 C 206 160 210 230 206 300" fill="none" stroke="${INK}" stroke-opacity=".07" stroke-width="1.2"/>
  <path d="M120 150 C 135 190 128 240 140 300" fill="none" stroke="${INK}" stroke-opacity=".05" stroke-width="1.2"/>
  <path d="M52 122 L 56 116 M248 122 L244 116" stroke="${INK}" stroke-opacity=".2"/>
  <path d="M88 318 Q150 325 212 318" fill="none" stroke="${INK}" stroke-opacity=".14" stroke-dasharray="3 3"/>`
}

function detailNeck(fill) {
  return `
  <rect x="0" y="0" width="300" height="340" fill="${fill}"/>
  <path d="M-10 70 C 60 230 240 230 310 70" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="22"/>
  <path d="M-10 70 C 60 230 240 230 310 70" fill="none" stroke="${INK}" stroke-opacity=".12" stroke-width="1" stroke-dasharray="4 4" transform="translate(0 16)"/>
  <rect x="112" y="40" width="76" height="46" fill="#FEF7DA" stroke="${INK}" stroke-opacity=".35"/>
  <text x="150" y="60" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${INK}" letter-spacing="1">VIVRA VERRA</text>
  <text x="150" y="75" text-anchor="middle" font-family="sans-serif" font-size="6.5" fill="${INK}">Designed to disappear.</text>
  <rect x="0" y="0" width="300" height="340" fill="none" stroke="${INK}" stroke-opacity=".18"/>`
}

function detailHem(fill) {
  return `
  <rect x="0" y="0" width="300" height="340" fill="${fill}"/>
  <path d="M0 250 L300 250" stroke="${INK}" stroke-opacity=".2" stroke-width="1"/>
  <path d="M0 262 L300 262 M0 270 L300 270" stroke="${INK}" stroke-opacity=".28" stroke-dasharray="5 4"/>
  <path d="M40 120 C 90 170 120 150 160 210 M200 80 C 220 140 250 150 270 230" fill="none" stroke="${INK}" stroke-opacity=".06" stroke-width="2"/>
  <rect x="208" y="226" width="30" height="42" fill="#025951"/>
  <text x="223" y="252" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#FEF7DA">V</text>
  <rect x="0" y="0" width="300" height="340" fill="none" stroke="${INK}" stroke-opacity=".18"/>`
}

const cache = new Map()

export function placeholder(view = 'front', fill = '#FFFDF6') {
  const key = view + fill
  if (cache.has(key)) return cache.get(key)
  let inner
  if (view === 'back') inner = shirt(fill, true)
  else if (view === 'detail-0') inner = detailNeck(fill)
  else if (view === 'detail-1') inner = detailHem(fill)
  else inner = shirt(fill, false)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340" width="300" height="340">${inner}</svg>`
  const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  cache.set(key, uri)
  return uri
}
