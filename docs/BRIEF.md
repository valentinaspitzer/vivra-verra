Quiero desarrollar el MVP de la tienda online de VIVRA VERRA, una marca de indumentaria nacida en Pipa, Brasil, que trabaja con cápsulas artísticas de edición limitada en colaboración con diferentes artistas.

El objetivo es crear una experiencia de compra que se aleje del e-commerce convencional y combine indumentaria, arte e interacción. La tienda debe permitir descubrir tanto las prendas como las historias detrás de cada cápsula.

Priorizar una experiencia minimalista, intuitiva, visual y editorial.

1. ARQUITECTURA DE INFORMACIÓN

La navegación principal estará compuesta por cuatro secciones:

Loja (Home)

Cápsulas

Sobre nós

Sacola

El detalle del producto será accesible tanto desde la Home como desde las páginas individuales de las cápsulas.

El header debe mantenerse presente en toda la web, con el logotipo de Vivra Verra, los accesos de navegación y un ícono de bolsa de compra con contador de productos.

El logotipo debe funcionar como acceso al inicio.

2. HOME — LOJA

La página de inicio es directamente la tienda. No quiero un banner de bienvenida ni una pantalla introductoria.

El protagonista de la Home debe ser un perchero interactivo que simule la experiencia de recorrer un perchero físico.

Composición

Perchero horizontal centrado en la pantalla.

Prendas fotográficas y realistas colgadas en perchas.

Todas las prendas inicialmente vistas de perfil.

Prendas próximas entre sí y ligeramente superpuestas.

Fondo neutro.

Mucho espacio negativo.

Composición limpia, sin elementos que compitan con el perchero.

Tomar como referencia visual la imagen del perchero adjunta.

Interacción

En reposo, todas las prendas están de perfil.

Al pasar el cursor sobre una prenda, esta gira suavemente hasta mostrar su dorso.

Las prendas contiguas se desplazan horizontalmente para generar espacio.

Debajo de la prenda seleccionada aparece su nombre, cápsula y precio.

Al retirar el cursor, la prenda vuelve a su posición inicial.

Al pasar el cursor sobre otra prenda, la transición entre ambas debe ser fluida.

Al hacer clic sobre una prenda, se abre el detalle del producto.

Permitir desplazamiento horizontal cuando la cantidad de prendas supere el espacio disponible.

Implementación del perchero

Utilizar los PNG transparentes de perfil y espalda proporcionados.

Simular la rotación mediante CSS, perspectiva y transiciones.

No utilizar modelos 3D ni Three.js.

Mantener el punto de anclaje de cada prenda en el gancho de la percha.

Evitar saltos, deformaciones, parpadeos y cambios de escala.

Sincronizar el desplazamiento horizontal de las prendas con la rotación.

Precargar las imágenes.

Si ya existe un componente de perchero desarrollado, reutilizarlo y mantener su funcionamiento.

Para las prendas cuyas imágenes todavía no estén disponibles, reutilizar temporalmente el modelo proporcionado como placeholder.

En mobile, permitir recorrer el perchero horizontalmente. Un primer toque sobre la prenda debe mostrar su dorso y un segundo toque permitir acceder al detalle.

3. CÁPSULAS

La sección Cápsulas funciona como un catálogo y archivo artístico de Vivra Verra.

Actualmente existen tres cápsulas:

CÁPSULA #001 — ALTINHA

CÁPSULA #002 — LATINOAMÉRICA RAÍZ

CÁPSULA #003 — SURFING

Índice de cápsulas

Mostrar todas las cápsulas mediante una composición visual editorial.

Cada cápsula debe incluir:

Imagen representativa.

Número de cápsula.

Nombre.

Nombre del artista.

Acceso a su página individual.

Evitar la apariencia de tarjetas convencionales de e-commerce.

Página individual de cada cápsula

Todas las cápsulas deben compartir la misma estructura, pero cada una puede tener sus propias imágenes, colores y universo visual.

Organizar la información en tres bloques consecutivos.

Bloque 1 — A história

Presentación conceptual de la cápsula.

Número de cápsula.

Nombre.

Descripción del concepto.

Historia e inspiración detrás de los diseños.

Imágenes representativas de su universo creativo.

Bloque 2 — O artista

Presentación del artista responsable de los diseños.

Nombre del artista.

Fotografía.

Breve biografía.

Descripción de su universo creativo.

Enlace a Instagram.

La información de la cápsula y del artista debe aparecer antes de los productos. Es importante que el usuario pueda conocer la historia detrás de las prendas antes de explorar los diseños.

Bloque 3 — Os modelos

Mostrar los diseños pertenecientes a la cápsula, generalmente entre dos y tres modelos, mediante una grilla de polaroids.

4. MODELOS — FORMATO POLAROID

Tomar como referencia estética la imagen adjunta de las prendas presentadas en tarjetas fotográficas.

No quiero utilizar cards convencionales de productos. Cada modelo debe presentarse como una polaroid o pieza de archivo editorial.

Composición de cada polaroid

Parte superior:

Imagen del modelo, mostrando principalmente el dorso de la prenda.

La imagen puede estar acompañada por un fondo fotográfico relacionado con el universo conceptual de la cápsula.

Marco blanco o color papel, inspirado en una fotografía impresa.

Parte inferior, dentro de la misma polaroid:

Nombre del modelo.

Breve descripción.

Talles disponibles.

Colores disponibles mediante pequeños círculos de color.

Precio.

Mantener la información compacta, utilizando una jerarquía tipográfica clara y una composición similar a una etiqueta editorial.

Funcionamiento

Cada polaroid representa un diseño, no una variante de color.

Al seleccionar un círculo de color, actualizar la imagen de la prenda.

Los talles deben indicar su disponibilidad para el color seleccionado.

Al hacer clic sobre la polaroid, abrir el detalle del producto.

Los modelos agotados deben poder permanecer visibles, identificados como «Esgotado».

Distribución

Dos modelos: dos polaroids.

Tres modelos: tres polaroids.

Adaptar la distribución al tamaño de la pantalla.

Mantener proporciones consistentes entre todas las polaroids.

Evitar sombras excesivas, bordes demasiado redondeados y elementos decorativos innecesarios.

La intención es que cada prenda se perciba como una pieza de una colección artística.

5. DETALLE DEL PRODUCTO

Al seleccionar una prenda desde el perchero o desde una polaroid, abrir un panel lateral.

El usuario debe poder consultar el producto sin abandonar la pantalla desde la cual está navegando.

Información

Nombre del modelo.

Cápsula a la que pertenece.

Galería de imágenes: frente, dorso y detalles.

Descripción.

Precio.

Colores disponibles.

Talles disponibles.

Guía de talles.

Disponibilidad de stock.

Indicador de edición limitada.

Botón «Adicionar à sacola».

Funcionalidades

Seleccionar color y actualizar las imágenes del producto.

Seleccionar talle.

Deshabilitar combinaciones sin stock.

Agregar el producto a la bolsa de compra.

Cerrar el panel y continuar navegando desde el mismo lugar.

Acceder a la historia de la cápsula correspondiente.

6. SOBRE NÓS

Crear una página editorial que presente la marca y su propósito.

Organizar el contenido alrededor de los siguientes ejes:

Qué es Vivra Verra.

El nacimiento de la marca en Pipa, Brasil.

La indumentaria como soporte para el arte.

El concepto de cápsulas.

Las colaboraciones con artistas.

Las ediciones limitadas.

El compromiso y el impacto social de la marca.

Utilizar imágenes, frases destacadas y bloques de texto breves.

Evitar una estructura corporativa. Debe sentirse como una extensión del universo creativo de la marca.

Dejar los textos y las imágenes preparados para ser reemplazados posteriormente.

7. SACOLA — CARRITO

Crear una bolsa de compra que se despliegue lateralmente desde cualquier sección de la web.

Información de cada producto

Imagen.

Nombre del modelo.

Cápsula.

Color seleccionado.

Talle seleccionado.

Cantidad.

Precio.

Funcionalidades

Modificar cantidades.

Eliminar productos.

Visualizar subtotal.

Actualizar el contador de productos del header.

Continuar comprando.

Botón «Finalizar compra».

Conservar los productos agregados al recargar la página mediante localStorage.

Para esta primera etapa, implementar un checkout simulado. No integrar todavía pagos reales ni sistemas de envíos.

8. ESTRUCTURA DE DATOS

Centralizar toda la información para que sea fácilmente editable y escalable.

La jerarquía de productos debe ser:

Cápsula → Modelo → Variante de color → Talle → Stock.

Cápsula

ID.

Número.

Nombre.

Descripción conceptual.

Historia.

Imágenes.

Artista.

Modelos asociados.

Estado: disponible o agotada.

Artista

ID.

Nombre.

Fotografía.

Biografía.

Instagram.

Modelo

ID.

Cápsula asociada.

Nombre.

Descripción.

Precio.

Variantes de color.

Guía de talles.

Variante de color

ID.

Nombre del color.

Código hexadecimal.

PNG de perfil.

PNG de espalda.

Imagen de frente.

Imágenes de detalles.

Talles y stock correspondiente.

El perchero, las polaroids, el detalle del producto y el carrito deben utilizar la misma fuente de datos. No duplicar manualmente la información de los productos entre componentes.

La estructura debe permitir incorporar nuevas cápsulas, artistas, modelos y colores sin modificar la arquitectura ni crear nuevas páginas desde cero.

Contemplar también que en el futuro puedan incorporarse ediciones especiales realizadas en colaboración con otras marcas y proyectos.

9. DIRECCIÓN ESTÉTICA

La experiencia debe transmitir arte, naturaleza, cultura, indumentaria y diseño contemporáneo.

Utilizar como referencia la identidad visual de Vivra Verra y las imágenes que adjunto.

Recursos visuales

Estética minimalista, artística y editorial.

Fondos neutros, tonos papel y arena.

Verde profundo como color principal de marca.

Hanken Grotesk como tipografía principal.

Tipografía manuscrita para detalles puntuales.

Texturas orgánicas y de papel cuando corresponda.

Mucho espacio negativo.

Composiciones fotográficas.

Animaciones suaves y naturales.

Cada cápsula puede tener su propio universo visual dentro de un sistema general coherente.

Evitar

Estética genérica de e-commerce.

Apariencia de plantilla prediseñada.

Gradientes.

Sombras excesivas.

Bordes demasiado redondeados.

Exceso de botones.

Exceso de información en una misma pantalla.

Animaciones innecesarias.

Elementos que compitan visualmente con las prendas.

10. REQUISITOS TÉCNICOS

Utilizar React y CSS.

Si ya existe un proyecto iniciado, respetar su estructura y stack tecnológico.

Diseño responsive para desktop y mobile.

Componentes reutilizables.

Navegación funcional entre todas las secciones.

Animaciones fluidas.

Optimización de imágenes.

Estados de selección, disponibilidad y carrito funcionales.

Navegación accesible mediante teclado.

Textos e imágenes fácilmente reemplazables.

Interfaz completamente en portugués de Brasil.

Precios expresados en reales brasileños (BRL).

Utilizar datos ficticios y placeholders para completar la información que todavía no esté disponible, sin presentarlos como contenido definitivo.

No incorporar funcionalidades fuera del alcance del MVP, como cuentas de usuario, favoritos, reseñas, newsletters, descuentos o sistemas de recomendación.

11. OBJETIVO FINAL

Quiero una tienda online funcional y navegable en la que existan dos maneras principales de descubrir las prendas:

Desde el perchero interactivo de la Home.

Desde las historias y los modelos de cada cápsula.

El perchero debe ser el diferencial interactivo de la tienda, mientras que las páginas de las cápsulas deben transmitir el valor artístico y conceptual de cada colección mediante una composición editorial y modelos presentados como polaroids.

La experiencia de compra debe ser sencilla y no competir con la identidad de la marca.

No quiero únicamente una propuesta visual, un wireframe o una explicación. Quiero que implementes directamente el MVP funcional, preparado para que pueda incorporar posteriormente las imágenes, los textos y los datos reales de Vivra Verra.