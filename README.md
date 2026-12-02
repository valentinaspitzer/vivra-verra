# VIVRA VERRA — Loja (MVP)

Tienda online en React + Vite. Interfaz en portugués de Brasil.

## Uso

```bash
npm install
npm run dev            # desarrollo en http://localhost:5173
npm run build          # sitio estático en dist/
npm run build:single   # un único index.html autocontenido en dist-single/
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Productos, precios, stock, cápsulas, ediciones, artistas, textos, guía de talles | `src/data/catalog.js` |
| Textos de "Sobre nós" | `src/pages/About.jsx` (array `CHAPTERS`) |
| Colores y tipografías de marca | `src/styles/base.css` (`:root`) |
| Medidas y ritmo del perchero | `src/styles/rack.css` (variables al inicio de `.rack`) |
| Logotipo oficial | `SITE.logoSrc` en `catalog.js` |

## Reemplazar las remeras por PNGs reales

1. Guardá los PNG transparentes en `public/pecas/` (proporción 300 × 340, prenda centrada, hombros a ~10 % del borde superior).
2. En `catalog.js`, dentro del producto y color, completá:

```js
images: {
  profile: '/pecas/roda-perfil.png',   // opcional
  front:   '/pecas/roda-frente.png',
  back:    '/pecas/roda-costas.png',
  details: ['/pecas/roda-gola.jpg', '/pecas/roda-barra.jpg'],
}
```

Si `profile` queda en `null`, el perchero gira la imagen frontal en 3D para simular el perfil. Si cargás un PNG de perfil, se muestra en reposo y se cruza con la frontal al girar. Las animaciones no cambian.

Fotos editoriales (cápsulas, artistas, sobre): campo `src` de cada imagen; `null` muestra un espacio reservado.

## Estructura

```
src/
  data/catalog.js        datos centralizados
  data/placeholders.js   remeras dibujadas (SVG) usadas cuando falta imagen
  lib/                   catálogo, sacola (localStorage), router por hash
  components/
    Rack.jsx             perchero: hover, arrastre, rueda, gestos táctiles, balanceo
    Garment.jsx          una prenda colgada (gancho + rotación perfil ⇄ frente)
    CartDrawer.jsx       sacola lateral
    Brand.jsx            logo, sellos, espacios de imagen, indicador de edición limitada
  pages/                 Início, Loja, Cápsulas, Edições, Produto, Sobre, Checkout
```

## Notas

- El checkout es simulado: no se procesa ningún pago ni se envían e-mails.
- Rutas: `#loja`, `#capsulas`, `#capsula-altinha`, `#edicoes`, `#edicao-casa-mare`, `#produto-semente`, `#sobre`, `#checkout`.
