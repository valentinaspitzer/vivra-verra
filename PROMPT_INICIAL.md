# Prompts para Claude Code — VIVRA VERRA

Pegá cada bloque cuando termine el anterior y lo hayas probado. Claude Code ya lee el archivo CLAUDE.md, así que acá solo va la tarea.

---

## Etapa 1 — Base y perchero (lo más importante)

```
Leé CLAUDE.md. Vamos a construir la tienda de VIVRA VERRA desde cero, por etapas.

En esta etapa solamente:
1. Creá el proyecto con React + Vite e instalá Hanken Grotesk y Just Me Again Down Here desde Google Fonts.
2. Armá src/data/catalog.js con 3 cápsulas, 2 ediciones especiales y unos 14 productos con datos ficticios (precio en R$ y stock por color y talle).
3. Generá un placeholder SVG de remera blanca (frente, dorso y dos detalles) que se use cuando la imagen sea null.
4. Construí los componentes Garment y Rack siguiendo las decisiones de CLAUDE.md, y mostralos en una Home simple con el filtro por cápsula.

Antes de escribir código, mostrame un plan corto. Cuando termines, levantá el servidor de desarrollo y decime qué tengo que probar.
```

## Etapa 2 — Navegación y producto

```
Ahora agregá:
- El header minimalista: logo provisorio en letra manuscrita, Loja, Cápsulas, Edições especiais, Sobre nós y el ícono de sacola con contador.
- Las rutas entre todas las secciones.
- La página de producto: galería (frente, dorso y detalles), cápsula, precio, selector de color, selector de talle con stock, guía de talles en un modal, descripción, botón "Adicionar à sacola", enlace a la historia de la cápsula e indicador de edición limitada.
- Debajo del producto, un perchero chico con el resto de la cápsula.
```

## Etapa 3 — Sacola y checkout

```
Agregá la sacola lateral que se abre desde la derecha: ver productos, color y talle, cambiar cantidades (con el stock como límite), eliminar, subtotal y frete (gratis desde R$ 400; si no, R$ 25). Tiene que guardarse en localStorage.
Después, un checkout simulado con datos de contacto y entrega, pago Pix / Cartão / Boleto (sin pedir datos de tarjeta) y una pantalla de confirmación con número de pedido.
```

## Etapa 4 — Contenido editorial

```
Agregá:
- La sección Cápsulas: un índice editorial y una página por cápsula con número gigante, historia, artista, galería del proceso creativo con placeholders, perchero de la cápsula, lista de modelos y edición limitada.
- Edições especiais, con la misma estructura pero mostrando la marca o el proyecto con el que se colabora.
- Sobre nós, con historia, Pipa, cápsulas, artistas, edición limitada y compromiso social. Todos los textos quedan editables.
```

## Etapa 5 — Pulido

```
Revisá todo en 390px y en 1440px. Ajustá espaciados, accesibilidad (foco visible, aria, teclado), rendimiento de las animaciones y prefers-reduced-motion. Escribí un README que explique cómo reemplazar los placeholders por los PNG reales.
```
