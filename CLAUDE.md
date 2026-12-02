# VIVRA VERRA — tienda online

Marca de indumentaria nacida en Pipa, Brasil. Hace cápsulas artísticas de edición limitada con distintos artistas. El brief completo está en `docs/BRIEF.md` y las referencias visuales en `docs/referencias/`.

## Reglas

- **Interfaz en portugués de Brasil** y precios en BRL (`brl()` en `src/lib/catalog.js`).
- **El perchero de la Home es el diferencial.** No se agregan banners ni pantallas de bienvenida.
- **Nada de cards genéricas de e-commerce.** Los modelos se presentan como polaroids.
- **Fuera de alcance del MVP:** cuentas de usuario, favoritos, reseñas, newsletter, descuentos y recomendaciones. Por ahora no hay pagos reales: el checkout es simulado.

## Arquitectura

- React 18 + Vite. Sin librerías de UI ni router externo: el router propio está en `src/lib/router.jsx`.
- Rutas: `/`, `/capsulas`, `/capsulas/:id` y `/sobre-nos`. En Vercel, `vercel.json` reescribe todas las rutas a `index.html`.
- **Producto y sacola son paneles laterales**, no páginas. El estado global vive en `src/lib/store.jsx`: sacola en `localStorage`, producto abierto y panel de la sacola.
- **Fuente única de datos:** `src/data/catalog.js`, con la jerarquía Cápsula → Modelo → Variante de color → Talle → Stock. El perchero, las polaroids, el panel y la sacola leen de ahí; no se duplican datos en los componentes.
- **Una cápsula nueva** se agrega en `CAPSULES` y su página se crea sola. Para una edición especial: `type: 'edicao-especial'` y `partner`.

## Perchero

Lo arma `src/components/Rack.jsx` + `Garment.jsx`. Todas las medidas y tiempos están en `src/config/rack.js`. Hay que conservar su funcionamiento:

- **Repouso:** cada prenda está de perfil, con un PNG de perfil real. Al activarse gira en Y hasta mostrar el dorso; el cambio de imagen ocurre a mitad del giro.
- **Anclaje:** el punto fijo es el gancho (`IMAGE_FORMAT.anchor`), y los ganchos siguen la ondulación de la rama (`bar.topProfile`).
- **Hover:** se calcula sobre el layout final (`hitTest`), así el movimiento de las prendas nunca activa otra.
- **Clic, toque y teclado:**
  - Desktop: el clic abre el panel.
  - Mobile: el primer toque muestra el dorso; el segundo abre el panel.
  - Teclado: el foco activa la prenda y Enter la abre.
- **Imágenes:** 624 × 822 px, transparentes, con el gancho en el mismo lugar en todas.

## Imágenes provisorias

- **Prendas:** en las variantes con `placeholder: true`, la imagen se generó recoloreando la remera lavanda real (script en el historial del repo). Hay que reemplazarlas por las fotos reales en `/public/prendas/`.
- **Fondos de polaroids y portadas:** son paisajes SVG que salen de `theme` en `src/lib/landscape.js`. Se reemplazan con `polaroidBackground` y `cover`.

## Marca

- **Fondo:** papel `#F7F3EA`. **Tinta:** Verde Profundo `#052520`. **Acentos:** Verde Bosque `#025951` y Azul Océano `#275687`.
- **Sin grises puros:** los neutros van teñidos de arena o verde.
- **Tipografía:** Hanken Grotesk, y "Just Me Again Down Here" solo para detalles puntuales.
- **Estilo editorial:** títulos grandes en mayúsculas con el número en superíndice, frases-manifiesto y mucho espacio negativo.
- **Evitar:** gradientes en la interfaz, sombras, bordes redondeados (máximo 2px) y botones de más.

## Cómo trabajar

- `npm run dev` para desarrollo y `npm run build` antes de subir.
- Revisar en 390px y en 1440px.
- Subir los cambios a `main`: Vercel publica solo en `vivra-verra.vercel.app`.
