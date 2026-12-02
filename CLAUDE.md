# VIVRA VERRA — tienda online

Tienda de indumentaria con cápsulas artísticas de edición limitada, creadas con distintos artistas. Nace en Pipa, Brasil, con raíces argentinas. La web tiene que sentirse como recorrer una tienda física y una revista de arte independiente, no como un e-commerce de plantilla.

## Reglas que no se negocian

- **Toda la interfaz y los textos visibles van en portugués de Brasil.** El código, los comentarios y los nombres de variables pueden estar en inglés o portugués.
- **El perchero interactivo es el protagonista.** Ninguna decisión puede restarle protagonismo.
- **Las prendas nunca van en tarjetas de e-commerce.** Se muestran como prendas colgadas o en listas editoriales de texto.
- **Precios en reales**, formateados con `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`.

## Marca (brandbook 2026)

### Paleta — sin grises

| Nombre | Hex | Uso |
|---|---|---|
| Verde Profundo | `#052520` | Tinta principal, textos, barra del perchero |
| Verde Bosque | `#025951` | Color principal, botones de acción |
| Azul Océano | `#275687` | Anotaciones manuscritas, como tinta de bolígrafo |
| Celeste Cielo | `#8BABBF` | Secundario |
| Arena Dorada | `#E9D7A9` | Fondos y bandas |
| Marfil | `#FEF7DA` | Fondo principal |

Ningún color gris. Los tonos neutros se tiñen de verde o de arena.

### Tipografía

- **Hanken Grotesk** (300 / 400 / 700) para textos e información. Los títulos van en 300, grandes y con letter-spacing negativo.
- **Just Me Again Down Here** (Google Fonts) para notas a mano, detalles y anotaciones, en Azul Océano.

### Recursos gráficos

- Textura sutil de papel en el fondo.
- Flechas dibujadas a mano en SVG.
- Sellos tipo estampilla con borde picado: "Made in Pipa", "Feito com propósito".
- Íconos de línea: ola, sol, caracol, concha, palmera, mano shaka, estrella de mar.
- Mucho espacio negativo.

### Evitar

Gradientes, sombras marcadas, bordes muy redondeados (máximo 2px), botones de más, estética corporativa o de lujo, y decoración que compita con las prendas.

### Tono de voz

Cercano, divertido, inspirador y minimalista. Frases de la marca:

- "This is not just a t-shirt."
- "Designed to disappear."
- "Quando acaba, não volta."
- "Produzimos pouco. Com intenção."
- "Cada cápsula é uma história."
- "Qui vivra verra."

## Técnica

- React + Vite, con JavaScript o TypeScript, sin librerías de UI.
- Animaciones con CSS: transforms 3D con `perspective` y `rotateY`. Nada de WebGL ni Three.js.
- **Todos los datos en un solo archivo editable**, `src/data/catalog.js`: productos, cápsulas, ediciones especiales, artistas, precios, stock por color y talle, e imágenes.
- **Imágenes de cada producto, por color:** `{ profile, front, back, details: [] }`. Si un valor es `null`, se usa un placeholder SVG de remera blanca generado en código.
- **PNG transparentes en proporción 300 × 340**, con la prenda centrada y los hombros a ~10 % del borde superior. Reemplazar un placeholder por un PNG no debe requerir tocar ningún componente.
- La sacola se guarda en `localStorage`, envuelto en try/catch.
- El checkout es simulado: no hay pasarela de pago real.
- Diseño responsive. Los objetivos táctiles miden 44px como mínimo y los inputs, 16px. Respetar `prefers-reduced-motion`.

## Perchero: decisiones que ya funcionaron (prototipo previo)

1. **Estructura en capas de cada prenda:**
   - un *slot* angosto en el flujo flex;
   - dentro, un contenedor que balancea con el scroll, con el pivote en el gancho;
   - dentro, un contenedor que balancea al hover;
   - dentro, el que gira en Y.

   El gancho queda fijo y los hombros giran con la prenda.
2. **Perfil = imagen frontal girada** (`rotateY(-74deg)`, con `perspective` de unos 760px en el padre) más un pequeño ángulo aleatorio por prenda para que no se vean idénticas. Si existe un PNG de perfil, se muestra en reposo y se funde con la frontal al girar.
3. **Abrir espacio animando el `flex-basis` del slot:** unos 60px en reposo, 330px cuando la prenda está activa y 88px para las vecinas.
4. **El área de hover es el slot, no la imagen.** La imagen tiene `pointer-events: none`; si no, al pasar el cursor por encima se activa la prenda vecina.
5. **Pista centrada con `margin: 0 auto`** cuando entra en pantalla. Así la prenda activa se abre hacia los dos lados y no se escapa del cursor.
6. **Balanceo al desplazar:** guardar la velocidad del scroll en una variable CSS `--sway` y aplicar `transition` con un cubic-bezier que tenga rebote. Leve, como máximo ±7°.
7. **Desktop:** la rueda vertical se convierte en scroll horizontal hasta llegar al borde del perchero; también se puede arrastrar con el mouse y usar flechas dibujadas.
8. **Mobile:** padding lateral de `50vw` y, cuando el scroll se detiene (unos 140 ms), activar la prenda más cercana al centro y centrarla por cálculo. Un toque sobre la prenda activa abre el producto.
9. **Filtro por cápsula:** las prendas salen escalonadas y entran deslizándose, como si las volvieran a colgar.
10. **Debajo de la prenda activa** aparecen el nombre, la cápsula (en letra manuscrita) y el precio.

## Contenido

- **Cápsulas:**
  - #001 Altinha — artista Tute Design.
  - #002 Latinoamérica Raíz — artista @cataclism0.
  - #003 Rincões de Pipa — en desarrollo; el filtro dice "Surfing".
- **Ediciones especiales:** colaboraciones con otras marcas y proyectos, como sección propia.
- **Imágenes:** por ahora, solo remeras blancas sin estampar. Los textos que todavía no estén definidos se marcan como provisorios.

## Cómo trabajar

- Antes de dar algo por terminado, levantar el servidor de desarrollo y revisar en el navegador (desktop y mobile) que el perchero funcione.
- Construir en etapas: primero el perchero, después el resto.
