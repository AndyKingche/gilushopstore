---
name: Gilú Shop
description: Tienda en línea de maquillaje original, con la calidez de una boutique de rubor.
colors:
  pink-primary: "#D95F80"
  pink-medium: "#D98BA7"
  pink-light: "#F2BBC9"
  blue-soft: "#B8D5D9"
  blush-paper: "#FFF7F8"
  ink: "#0D0D0D"
  text-muted: "#737373"
  white: "#FFFFFF"
  gray-100: "#F8F8F8"
  gray-300: "#E0E0E0"
  gray-400: "#BDBDBD"
  error: "#C0392B"
typography:
  display:
    fontFamily: "Nunito, sans-serif"
    fontSize: "clamp(38px, 5vw, 64px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Nunito, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 46px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Nunito, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Nunito, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Nunito, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.2em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
spacing:
  section: "clamp(72px, 9vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.pink-primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 7px 0 26px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-round:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  button-round-hover:
    backgroundColor: "{colors.pink-primary}"
    textColor: "{colors.white}"
  input-field:
    backgroundColor: "{colors.gray-100}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "24px 18px 8px"
    height: "60px"
  chip-segmented:
    backgroundColor: "{colors.gray-100}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.pill}"
    height: "40px"
  chip-segmented-active:
    backgroundColor: "{colors.white}"
    textColor: "{colors.pink-primary}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.lg}"
    padding: "clamp(20px, 3vw, 28px)"
  panel-blush:
    backgroundColor: "{colors.blush-paper}"
    rounded: "{rounded.xl}"
    padding: "clamp(28px, 5vw, 56px)"
---

# Design System: Gilú Shop

## Overview

**Creative North Star: "La boutique de rubor"**

Gilú se siente como una boutique de belleza bien cuidada: mucho blanco para respirar, el rosa como firma y el producto siempre al frente. Las superficies importantes (héroes, resúmenes de pedido, paneles de marca) son paneles color rubor que van del blanco rosado al rosa claro y terminan en un toque celeste, con un orbe suave y un anillo punteado como objeto de marca. Todo lo demás es blanco y tranquilo, para que el maquillaje real sea lo que brilla.

Los componentes son suaves y táctiles: esquinas generosas, píldoras, campos con etiqueta flotante y botones que responden al toque con una ligera escala. El movimiento es corto y decidido: entradas con desenfoque que se aclaran, títulos que suben desde una máscara y detalles de celebración que solo aparecen en momentos raros (una compra aprobada, el primer saludo tras iniciar sesión).

La promesa de la marca es vender solo maquillaje original; el diseño la acompaña mostrando el producto real con calma y cuidado.

**Key Characteristics:**
- Paneles color rubor con orbe y anillo punteado como objeto de marca.
- Títulos enormes en Nunito 800 con una palabra destacada en degradado rosa.
- Un solo botón principal en píldora con disco blanco e icono.
- Esquinas muy redondeadas (12 a 32px) y píldoras en todo lo que se toca.
- Movimiento con ease-out fuerte, siempre bajo 300ms en la interfaz.

## Colors

Paleta cálida y luminosa: blanco dominante, rosa como voz de la marca y un celeste muy suave que equilibra el calor.

### Primary
- **Rosa Gilú** (#D95F80): botón principal, enlaces activos, texto destacado, puntos de progreso y anillos de foco. Es la voz de la marca y nunca se usa como fondo de grandes áreas.

### Secondary
- **Rosa Malva** (#D98BA7): segundo tono del degradado de títulos y del avatar; acompaña al Rosa Gilú, nunca lo reemplaza.
- **Rubor Claro** (#F2BBC9): base de los paneles rubor, halos de fondo y chispas.

### Tertiary
- **Celeste Bruma** (#B8D5D9): remate frío al final de los paneles rubor y del anillo del avatar. Es el 10% que calma el rosa.

### Neutral
- **Papel Rubor** (#FFF7F8): arranque de todos los paneles color rubor.
- **Tinta** (#0D0D0D): títulos, texto principal y el relleno oscuro que barre el botón principal al pasar el mouse.
- **Gris Suave** (#737373): texto secundario, subtítulos y descripciones.
- **Blanco** (#FFFFFF): fondo de página, tarjetas y discos de icono.
- **Gris Nube** (#F8F8F8): fondo de campos y controles segmentados en reposo.
- **Gris Borde** (#E0E0E0) y **Gris Pálido** (#BDBDBD): bordes y estados inactivos.
- **Rojo Aviso** (#C0392B): solo errores de formulario y de pago.

### Named Rules
**The Blush Panel Rule.** Una superficie importante por vista lleva el panel rubor (Papel Rubor → Rubor Claro → Celeste Bruma). El resto de la página se queda en blanco.

**The Semantic Status Rule.** Los estados de pedido conservan sus tonos propios: pendiente ámbar (#A66C20), en camino verde azulado (#487D80), entregado verde (#4A8054), cancelado rojo apagado (#B2554F). El rosa nunca significa un estado.

## Typography

**Display Font:** Nunito (con sans-serif)
**Body Font:** Nunito (con sans-serif)

**Character:** Una sola familia redondeada que pasa de muy pesada y apretada en los títulos a ligera y abierta en el texto; se siente amable y segura a la vez.

### Hierarchy
- **Display** (800, clamp(38px, 5vw, 64px), 1): títulos de página. Cada línea sube desde una máscara; una palabra va en itálica con degradado rosa.
- **Headline** (800, clamp(32px, 3.6vw, 46px), 1): títulos de sección como «Mis pedidos».
- **Title** (800, 17 a 22px, 1.3): títulos de tarjeta, nombres de producto, totales.
- **Body** (400 a 600, 15 a 16px, 1.6): descripciones y subtítulos en Gris Suave, con un máximo de unos 420px en bloques centrados.
- **Label** (700 a 800, 11 a 13px, 0.12 a 0.2em, mayúsculas): eyebrows sobre los títulos, leyendas de sección y etiquetas pequeñas.

### Named Rules
**The One Gradient Word Rule.** El degradado rosa (Rosa Gilú → Rosa Malva) se aplica a una sola palabra en itálica por título y a nada más. En estados negativos (rechazo, error) esa palabra toma el tono del estado, no el degradado.

**The Plain Eyebrow Rule.** El eyebrow es una etiqueta en mayúsculas y color de marca, sin línea decorativa delante.

## Layout

Contenedor centrado de hasta 1280px con 24px de margen lateral (16px en móvil). Las secciones se separan con un ritmo vertical de clamp(72px, 9vw, 120px). Las vistas de tarea usan dos columnas (contenido 1.3fr, resumen 1fr) con el resumen fijo al hacer scroll en escritorio; bajan a una sola columna por debajo de 960px. El header es una rejilla de tres columnas (1fr auto 1fr) para que el logo quede siempre centrado; la navegación completa cabe desde 1200px y por debajo se usa el menú hamburguesa. Todas las columnas usan `minmax(0, 1fr)` para no desbordar.

## Elevation & Depth

Profundidad suave y teñida de rosa: las sombras nunca son grises neutras, sino rosas difusas que caen hacia abajo. Las tarjetas flotan apenas; los paneles rubor flotan un poco más. El header se vuelve translúcido con desenfoque solo al hacer scroll.

### Shadow Vocabulary
- **Panel** (`box-shadow: 0 40px 80px -48px rgba(217, 95, 128, 0.55)`): paneles rubor y tarjetas protagonistas.
- **Tarjeta** (`box-shadow: 0 24px 48px -36px rgba(217, 95, 128, 0.5)`): tarjetas de formulario, pedidos y recibos.
- **Botón** (`box-shadow: 0 14px 30px -12px rgba(217, 95, 128, 0.75)`): el botón principal en reposo.
- **Popover** (`box-shadow: 0 24px 48px -24px rgba(217, 95, 128, 0.45), 0 2px 6px rgba(13, 13, 13, 0.04)`): menús del header.

### Named Rules
**The Pink Shadow Rule.** Toda sombra se tiñe con Rosa Gilú y tiene un desplazamiento negativo grande, para que se sienta como un brillo bajo el objeto y no como un borde sucio.

## Shapes

Formas suaves en todas partes. Controles e insignias son píldoras (999px); campos y miniaturas 12 a 16px; tarjetas 24px; paneles grandes 32px. Los círculos (orbes, avatares, discos de icono, puntos de progreso) son el motivo recurrente, y el anillo punteado que gira despacio alrededor de un orbe es la silueta de marca.

## Components

### Buttons
Suaves y táctiles; un solo botón principal por vista.
- **Shape:** píldora (999px), 56px de alto.
- **Primary:** fondo Rosa Gilú, texto blanco en 700, con un disco blanco de 42px a la derecha que lleva una flecha rosa.
- **Hover / Focus:** un relleno Tinta barre de izquierda a derecha con clip-path (400ms) y la flecha avanza 3px; foco con contorno rosa de 3px separado 4px. Al presionar, escala 0.97.
- **Round control:** círculo blanco de 44px con borde tenue que se vuelve Rosa Gilú al pasar el mouse (flechas de carrusel, carrito, cuenta).
- **Text link:** texto en 700 con subrayado tenue que se intensifica al pasar el mouse.

### Chips
- **Style:** control segmentado en píldora sobre Gris Nube con borde Gris Borde; cada opción es una píldora interna de 40px.
- **State:** la opción activa pasa a blanco, texto Rosa Gilú y sombra rosa; puede llevar un contador redondo que se vuelve rosa al activarse.

### Cards / Containers
- **Corner Style:** 24px; los paneles rubor 32px.
- **Background:** blanco con borde casi invisible (Tinta al 6%), o el degradado rubor en paneles.
- **Shadow Strategy:** sombra Tarjeta en reposo; al pasar el mouse el borde toma un toque de rosa.
- **Internal Padding:** clamp(20px, 3vw, 28px) en tarjetas; clamp(28px, 5vw, 56px) en paneles.

### Inputs / Fields
- **Style:** campo de 60px sobre Gris Nube, borde Gris Borde, 16px de radio y 16px de texto. La etiqueta vive dentro del campo y flota hacia arriba (escala 0.78) al enfocar o escribir.
- **Focus:** fondo blanco, borde Rosa Gilú y halo rosa de 4px; la etiqueta se vuelve rosa.
- **Error / Disabled:** borde y etiqueta Rojo Aviso con un mensaje corto debajo; el botón de envío deshabilitado pasa a Gris Borde sin sombra.

### Navigation
- **Style:** header blanco de 80px con navegación en mayúsculas 13px/700; el subrayado rosa crece desde la izquierda con scaleX al pasar el mouse o en la ruta activa. Los menús desplegables son tarjetas de 24px que crecen desde la esquina de su botón.
- **Cuenta:** con sesión iniciada se muestra un avatar redondo con la inicial, un anillo cónico en los colores de marca y un corazón blanco; el nombre vive dentro del menú, nunca en la barra.
- **Mobile:** cajón lateral con esquinas redondeadas que se puede cerrar deslizando, buscador arriba y enlaces en píldora.

### Blush Panel
El objeto de marca: panel de 32px de radio con el degradado rubor, un orbe blanco translúcido y un anillo punteado Rosa Gilú que gira en 60s. Aloja el logo y sus beneficios, el héroe de una página, el resumen de un pedido o el medallón de un resultado de pago.

### Progress Tracker
Cinco puntos unidos por un riel; el relleno degradado crece con scaleX hasta el paso actual, y el punto actual lleva un halo rosa. Se usa en el seguimiento de pedidos y, en versión corta, en los pasos de compra.

## Do's and Don'ts

### Do:
- **Do** usar un solo botón principal en píldora con disco e icono por vista; las acciones secundarias van como enlace de texto.
- **Do** destacar una sola palabra por título con el degradado rosa en itálica.
- **Do** animar solo transform, opacity y filter, con ease-out cubic-bezier(0.23, 1, 0.32, 1) y menos de 300ms en la interfaz.
- **Do** escalar a 0.97 todo lo que se presiona y limitar los hovers a `(hover: hover) and (pointer: fine)`.
- **Do** dejar en `prefers-reduced-motion` solo fundidos: sin desplazamientos, giros ni chispas.
- **Do** mostrar los productos con `mix-blend-mode: multiply` sobre fondos claros para que se integren al panel.

### Don't:
- **Don't** usar sombras grises neutras; toda sombra se tiñe de rosa.
- **Don't** usar el rosa para comunicar estados de pedido; esos tienen sus tonos propios.
- **Don't** poner el nombre de la persona en la barra del header.
- **Don't** añadir una línea decorativa delante del eyebrow.
- **Don't** usar `transition: all`, ease-in ni animaciones de más de 300ms en controles de uso frecuente.
