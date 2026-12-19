---
name: Organic Nails Chile
status: propuesta · pendiente de aprobación humana (ver "Decisiones pendientes")
date: 2026-12-19
author: design-director
concept: "El frasco negro y el color adentro: una vitrina en tinta y papel, firmada por la O didona del logo, donde el color lo ponen el producto y la formación."
colors:
  paper:        { value: "#FFFFFF", source: options.store_background }
  text:         { value: "#333333", source: options.store_text_color }
  heading:      { value: "#222222", source: options.primary_color }
  ink:          { value: "#0B0B0B", source: options.header_bg }
  on-ink:       { value: "#F4F1F1", source: options.header_color }
  teal:         { value: "#4EC0A6", source: options.main_button_color }
  on-teal:      { value: "#0B0B0B", source: options.main_button_text_color (NUEVA) }
  teal-deep:    { value: "#0F6E5F", source: options.accent_text_color (NUEVA) }
  adc:          { value: "#E22323", source: options.adc_button_color }
  on-adc:       { value: "#FFFFFF", source: options.adc_button_text_color (NUEVA) }
  sale:         { value: "#F44336", source: options.sale_tag }
  pearl:        { value: "#F5F2EF", source: fijo }
  muted:        { value: "#5E5955", source: fijo }
  line:         { value: "#E4DFDA", source: fijo (solo decorativo) }
  line-strong:  { value: "#8A847E", source: fijo (bordes de inputs, 3:1) }
typography:
  display: { family: "Bodoni Moda", source: options.titles_font, weights: [400, 500, 600], fallback: "Didot, 'Bodoni 72', Georgia, serif" }
  text:    { family: "Barlow", source: options.general_font, weights: [400, 500, 600, 700], fallback: "system-ui, -apple-system, 'Segoe UI', sans-serif" }
  base-size: options.general_font_size (16px)
spacing: [0, 4, 8, 12, 16, 24, 32, 48, 64, 96]
rounded: { none: 0, xs: 2px, pill: 999px, full: 50% }
elevation: { flat: none, raised: "0 10px 24px -14px rgba(11,11,11,.35)", overlay: "0 24px 48px -16px rgba(11,11,11,.45)" }
motion: { fast: 150ms, base: 240ms, slow: 400ms, easing: "cubic-bezier(.2,.7,.2,1)" }
---

# DESIGN.md · Organic Nails Chile

Este es el sistema visual del rediseño. Se lee junto con `PRODUCT.md`, que define público, objetivos y antiobjetivos.
Lo implementa `theme-builder`; `design-critic` lo usa como vara de medida.
Todavía no hay auditoría de línea base en `reports/`. Esta dirección se basa en el código del tema, en `settings.json`, en `data/store.json` y en las imágenes del comerciante (`theme/assets/library/`).

---

## 1. Concepto

> **El frasco negro y el color adentro.** La tienda es el frasco: tinta, papel y la O didona del logo como firma. El color lo ponen las fotos de producto, los banners del comerciante y la formación, que tiene su propio color: el teal.

Por qué este concepto y no otro:
- **El logo ya marca el tono.** Es monocromo, con una "O" didona de alto contraste (de moda editorial), "organic" en una sans condensada y "N A I L S" muy espaciado. Eso es refinado y oficial sin añadir nada.
- **Los envases son negros.** El color gel, el protein bond y los acrílicos vienen en frascos negro mate con el color a la vista. El tema imita esa relación: un marco negro y blanco que deja ver el color.
- **Los banners del comerciante ya son estridentes.** Tienen degradados teal-morado, tipografía pesada y texto incrustado. Si el marco también grita, todo compite. Un marco sobrio hace que el banner se lea como campaña, y la tienda, como marca establecida.
- **El teal ya es del comerciante.** Es su `main_button_color` (#4EC0A6) y el color de su pieza "Ruta de capacitación". Se le asigna un papel fijo: **Aprender**. Así, la formación tiene identidad propia y deja de ser una categoría más.

Tres palabras de `PRODUCT.md` y cómo se traducen:
| Palabra | Cómo se ve |
|---|---|
| Creativa | Contraste de escala: Bodoni grande frente a Barlow compacta. Bloques de color plano (teal y tinta) para los caminos. El color del producto manda. |
| Refinada | Mucho papel, filetes finos, radios casi nulos, una sola familia de display. Nada de brillos ni efectos. |
| Oficial | Franja superior "Distribuidor oficial", un sello circular con la O, sucursales con dirección real y orden tipográfico de catálogo. |

---

## 2. Lo que hay hoy y obliga a decidir

Hallazgos del código y de la configuración que motivan las decisiones. Los números de contraste los calculé con la fórmula WCAG 2.x.

| # | Hallazgo | Dónde | Impacto |
|---|---|---|---|
| H1 | Botón principal teal #4EC0A6 con texto blanco: **2,23:1** | `color_pickers.css.liquid` · `.btn-primary` | P1 de contraste en todos los "Ver opciones" |
| H2 | Hover de enlaces teal sobre blanco: **2,23:1** | `options.links_color_hover` | El hover solo se distingue por color |
| H3 | Precio de oferta y etiqueta #F44336 con blanco: **3,68:1** | `options.sale_tag` | P1 en la etiqueta "Oferta -X%" |
| H4 | Toast verde #28A745 con texto blanco: **3,13:1** | `options.cart_notification_color` | P1 en la confirmación de "agregado" |
| H5 | Hay tres colores de botón compitiendo (teal, rojo y gris) | `options.*button*` | Sin jerarquía de acción |
| H6 | `truncate:35` corta los nombres justo donde está la información (por ejemplo, "ACRILICO CREAMY WHITE 7G + MONOM..") | `list_product.liquid` L28 | La manicurista no distingue variantes |
| H7 | "ORGANIC NAILS" aparece como marca en casi los 370 productos, con mayúsculas inconsistentes | `data/store.json` · `show_brand` | Ruido repetido en cada tarjeta |
| H8 | El enlace `tel:` concatena los 4 teléfonos en un solo número | `footer.liquid` L22 | Llamar no funciona |
| H9 | `footer_description` se imprime sin `newline_to_br` y las 4 sucursales quedan en un solo párrafo | `footer.liquid` L9 | Las sucursales se leen mal (va contra el objetivo 2) |
| H10 | Newsletter activo con `mailchimp_post_url` vacío: el formulario no envía a ninguna parte | `footer.liquid` | Promesa rota |
| H11 | `case products_home`: con "latest-and-featured-home" solo entra el primer `when` y nunca se muestra "Lo último" | `home.liquid` | Verificar en la vista previa |
| H12 | El botón del slide 6 lee `button-slider-5` | `carousel_home.liquid` L155 | Bug menor |
| H13 | El banner de respaldo usa `placehold.it`, un servicio que ya no existe | `banners_home.liquid` | Imagen rota si se vacía un banner |
| H14 | Barra superior fija de 2 líneas (con la dirección) también en el móvil | `header_area.liquid` + `topbar_text` | Ocupa unos 60 px de pantalla permanente |
| H15 | Los slides miden aproximadamente 2,4:1 y traen el texto incrustado: a 375 px el texto queda ilegible | `slider-*` | Hero ilegible en el móvil |
| H16 | Atributo mal formado en las miniaturas: `alt="..."/ class=` | `product/Default.liquid` L57 | HTML inválido |
| H17 | El menú principal tiene unos 20 ítems de primer nivel, incluido "TUTORIALES ORGANIC" que apunta a `/` | Menú del admin (`data/store.json`) | Lo ordena el comerciante, no el tema |

Los que sí pasan AA hoy: texto #333 sobre blanco (12,6:1); header #F4F1F1 sobre #0B0B0B (≈17:1); topbar #F6EFEF sobre #333 (≈11:1); footer #333 sobre #F9F9F9 (12,0:1); ADC rojo #E22323 con blanco (4,67:1, justo); secundario #666 con blanco (5,74:1).

---

## 3. Color

### 3.1 Roles

El tema reparte el color por **material**, no por decoración. Cada camino tiene su superficie:

| Superficie | Token | Uso | Camino |
|---|---|---|---|
| Papel | `--o-paper` | Fondo general, tarjetas, ficha | **Comprar** |
| Teal | `--o-teal` + `--o-on-teal` | Bloque de formación, botón primario, chip de curso | **Aprender** |
| Tinta | `--o-ink` + `--o-on-ink` | Header, menú, bloque "Visítanos", botón de compra si se aprueba | **Visitar** y marca |
| Perla | `--o-pearl` | Secciones alternas, panel de resumen del carrito, fondo de la galería | Respiro |

Proporciones orientativas por pantalla: papel y perla, 70-80 %; tinta, 10-20 %; teal, 5-10 %; rojo de oferta, solo en etiquetas. El resto del color lo aportan las fotos.

### 3.2 Tokens y su origen en el admin

Todos los tokens viven como variables CSS en `:root`, dentro de `theme/assets/color_pickers.css.liquid`. Así, el comerciante sigue cambiándolos desde **Temas > Opciones**. Los valores "fijos" son neutros que no conviene exponer.

```css
/* color_pickers.css.liquid — bloque nuevo al inicio */
:root {
  --o-paper:      {{ options.store_background }};
  --o-text:       {{ options.store_text_color }};
  --o-heading:    {{ options.primary_color }};
  --o-ink:        {{ options.header_bg }};
  --o-on-ink:     {{ options.header_color }};
  --o-menu-bg:    {{ options.menu_bg }};
  --o-menu-fg:    {{ options.menu_color }};
  --o-teal:       {{ options.main_button_color }};
  --o-on-teal:    {{ options.main_button_text_color | default: '#0B0B0B' }};
  --o-btn-hover:  {{ options.main_button_color_hover }};
  --o-accent:     {{ options.accent_text_color | default: '#0F6E5F' }};
  --o-adc:        {{ options.adc_button_color }};
  --o-on-adc:     {{ options.adc_button_text_color | default: '#FFFFFF' }};
  --o-secondary:  {{ options.secondary_button_color }};
  --o-link:       {{ options.links_color }};
  --o-link-hover: {{ options.links_color_hover }};
  --o-sale:       {{ options.sale_tag }};
  --o-footer-bg:  {{ options.footer_background_color }};
  --o-footer-fg:  {{ options.footer_color }};
  --o-toast:      {{ options.cart_notification_color }};
  --o-topbar-bg:  {{ options.topbar_bg }};
  --o-topbar-fg:  {{ options.topbar_color }};
  /* fijos */
  --o-pearl:       #F5F2EF;
  --o-muted:       #5E5955;
  --o-line:        #E4DFDA;
  --o-line-strong: #8A847E;
}
```

Reglas:
- Ningún selector de `organic.css` lleva un hex. Todo va con `var(--o-*)`.
- Las reglas actuales de `color_pickers.css.liquid` (`.btn.btn-primary`, `header`, `footer`…) siguen ahí, reescritas para usar las variables. No se borra ningún `options.*` existente.
- El `.btn:hover { … !important }` global actual pinta de gris todos los botones al pasar el cursor, incluidos el ADC y el de oferta. Se acota a `.btn-primary` y `.btn-secondary`.

### 3.3 Contraste verificado (WCAG 2.2 AA)

Pares que usa el sistema, con los valores actuales de `settings.json` y los propuestos:

| Texto / elemento | Fondo | Ratio | AA texto (4,5) | AA UI y grande (3) |
|---|---|---|---|---|
| `--o-text` #333333 | papel #FFFFFF | 12,6 | Sí | Sí |
| `--o-heading` #222222 | papel | 15,9 | Sí | Sí |
| `--o-text` #333333 | perla #F5F2EF | 11,3 | Sí | Sí |
| `--o-muted` #5E5955 | papel | 6,9 | Sí | Sí |
| `--o-muted` #5E5955 | perla | 6,2 | Sí | Sí |
| `--o-accent` #0F6E5F | papel | 6,3 | Sí | Sí |
| `--o-accent` #0F6E5F | perla | 5,6 | Sí | Sí |
| `--o-on-teal` #0B0B0B | teal #4EC0A6 | 8,8 | Sí | Sí |
| teal #4EC0A6 (eyebrow) | tinta #0B0B0B | 8,8 | Sí | Sí |
| `--o-on-ink` #F4F1F1 | tinta #0B0B0B | ≈17 | Sí | Sí |
| blanco | hover #333333 | 12,6 | Sí | Sí |
| `--o-on-adc` #FFFFFF | ADC #E22323 (actual) | 4,67 | Sí (justo) | Sí |
| blanco | tinta #0B0B0B (ADC propuesto) | 19,7 | Sí | Sí |
| blanco | secundario #666666 | 5,7 | Sí | Sí |
| borde input #8A847E | papel | 3,7 | n/a | Sí |
| **blanco** | **teal #4EC0A6** | **2,2** | **No** | **No** → prohibido |
| **teal #4EC0A6** (texto/hover) | **papel** | **2,2** | **No** | **No** → prohibido como texto |
| **blanco** | **oferta #F44336** (actual) | **3,7** | **No** | Sí |
| blanco | oferta #C62828 (propuesto) | 5,6 | Sí | Sí |
| tinta #0B0B0B | oferta #F44336 | 5,3 | Sí | Sí |
| **blanco** | **toast #28A745** (actual) | **3,1** | **No** | Sí |
| tinta #0B0B0B | toast #28A745 | 6,3 | Sí | Sí |

Decisiones que se derivan:
1. **El teal nunca lleva texto blanco ni se usa como color de texto sobre claro.** Es superficie (con tinta encima) o acento sobre tinta. Para texto teal sobre claro se usa `--o-accent` (#0F6E5F).
2. **Etiqueta de oferta:** mientras `sale_tag` siga en #F44336, el texto de la etiqueta va en tinta #0B0B0B (5,3:1). El precio rebajado va en `--o-heading` con peso 700, no en rojo; el rojo queda solo en la etiqueta. Si el humano aprueba #C62828, la etiqueta pasa a texto blanco.
3. **Toast:** el texto va en tinta sobre `--o-toast` mientras siga en #28A745.
4. **Enlaces:** el hover añade subrayado (`text-decoration-thickness: 1px; text-underline-offset: 3px`), así el color no es la única señal. En el cuerpo de texto, los enlaces usan `--o-accent` subrayado.
5. **Gris solo sobre papel o perla.** `--o-muted` nunca va sobre teal, tinta ni rojo.

---

## 4. Tipografía

### 4.1 Familias

| Rol | Propuesta | Hoy | Por qué |
|---|---|---|---|
| Display (`options.titles_font`) | **Bodoni Moda** (Google Fonts, 400-900) | Montserrat | Es la familia de la "O" del logo: didona de alto contraste. Da el aire refinado y editorial que pide la marca sin inventar un logotipo nuevo. |
| Texto e interfaz (`options.general_font`) | **Barlow** (Google Fonts, 100-900) | Montserrat | Grotesca de origen técnico (señalética), de la familia visual del "organic" condensado del logo y de las etiquetas de tono ("173 Romance") de los posts del comerciante. Los nombres de producto vienen en MAYÚSCULAS desde el catálogo, y Barlow los compone compactos y legibles. Montserrat en mayúsculas es ancha y rompe en 3 líneas en tarjetas de 170 px. |
| Nombre de tienda (`options.store_name`) | Sin cambio | Montserrat | La tienda tiene logo en imagen, así que esta fuente no se ve. Propuesta: cargarla solo si `store.logo == empty` y ahorrar una petición. |

**Esto es una decisión pendiente para el humano** (ver §11): cambiar las fuentes cargadas modifica `settings.json`, y añadir familias a las listas modifica `options.json`.

Alternativa sin tocar las listas del admin (plan B): `titles_font = "Abril Fatface"` (didona que ya está en la lista de títulos) y `general_font = "Montserrat"`. Es más pesada y menos fina que Bodoni Moda, pero conserva la idea y se cambia solo desde el admin.

### 4.2 Integración con `fonts.liquid` y el admin
- Se añade `{"label": "Barlow", "value": "Barlow"}` a `general_font.options` y `{"label": "Bodoni Moda", "value": "Bodoni Moda"}` a `titles_font.options` en `options.json`. No cambian los `default`.
- En `fonts.liquid`, los pesos se piden por rol en vez de 300-800 para todo: texto `:400,500,600,700`; display `:400,500,600`. Bodoni Moda no tiene 300: con la API v1 de WebFont, los pesos inexistentes deberían omitirse, pero hay que **verificarlo en la vista previa** (pestaña Red, sin 400 en la petición de CSS).
- Se exponen como variables:
  ```css
  :root {
    --o-font-text: '{{ options.general_font }}', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --o-font-display: '{{ options.titles_font }}', Didot, 'Bodoni 72', Georgia, serif;
  }
  ```
- Hoy `fonts.liquid` aplica `titles_font` solo a `h1, h2`. Se amplía a `.o-display` y se mantiene `!important` donde ya existe, para no perder la precedencia del admin.
- Si el comerciante elige otra fuente en el admin, todo sigue funcionando: los tokens no nombran familias, solo variables.

### 4.3 Escala (móvil primero)

`base = options.general_font_size` (16 px). Los tamaños de título que ya controla el admin se respetan en escritorio y se reducen en el móvil con Liquid (`{{ options.title_font_size | remove: 'px' | times: 0.8 }}px`).

| Token | Uso | Familia | Móvil | ≥ 992 px | Peso | Interlineado | Tracking |
|---|---|---|---|---|---|---|---|
| `display` | Apertura de sección (Aprender, Visítanos) | Display | 36 px | 56 px | 500 | 1,05 | -0,01em |
| `h1` | Título de página o categoría | Display | 80 % de `title_font_size` | `title_font_size` (34) | 500 | 1,1 | 0 |
| `h2` | Título de bloque | Display | 24 px | `block_title_font_size` (28) | 500 | 1,15 | 0 |
| `h3` | Subtítulo, nombre de sucursal | Texto | 18 px | 20 px | 600 | 1,25 | 0 |
| `eyebrow` | Rótulo sobre títulos | Texto | 12 px | 12 px | 600 | 1,2 | 0,16em, MAYÚS |
| `body` | Texto corrido | Texto | `base` | `base` | 400 | 1,55 | 0 |
| `body-sm` | Ayudas, direcciones | Texto | 14 px | 14 px | 400 | 1,5 | 0 |
| `ui` | Botones y menú | Texto | 15 px | `menu_font_size` (14) | 600 | 1 | 0,06em, MAYÚS |
| `product-name` | Nombre en la tarjeta | Texto | 14 px | 15 px | 600 | 1,3 | 0,02em |
| `price` | Precio en la tarjeta | Texto | 18 px | 20 px | 700 | 1,1 | 0, `tabular-nums` |
| `price-xl` | Precio en la ficha | Texto | 26 px | 30 px | 700 | 1,1 | 0, `tabular-nums` |
| `price-old` | Precio tachado | Texto | 14 px | 14 px | 400 | 1,1 | `--o-muted` |

Reglas:
- **Bodoni solo a 24 px o más.** Debajo de eso sus trazos finos se pierden en pantallas de gama media.
- **Bodoni nunca en mayúsculas sostenidas ni en párrafos.** Va en titulares de una o dos líneas, en caja alta y baja.
- El `eyebrow` imita el espaciado de "N A I L S" del logo. Es la conexión tipográfica con la marca y aparece como máximo una vez por bloque.
- Los nombres de producto se dejan como vienen. **No** se aplica `text-transform: lowercase` ni `capitalize`: el catálogo tiene siglas (UV, LED, 3G, 15ML) que se romperían.
- Precios con `font-variant-numeric: tabular-nums` para que las columnas de la grilla se alineen.
- La medida del texto corrido es de 65ch como máximo (descripciones de producto y de curso).

---

## 5. Espaciado y layout

- **Base de 4 px.** Escala: `--o-s1` 4, `--o-s2` 8, `--o-s3` 12, `--o-s4` 16, `--o-s5` 24, `--o-s6` 32, `--o-s7` 48, `--o-s8` 64, `--o-s9` 96.
- **Ritmo de secciones:** 48 px en el móvil y 80 px desde 992 px (`--o-section`).
- **Contenedor:** se usa el `.container` de Bootstrap con `max-width: 1240px` a partir de 1200 px. El header sigue respetando `options.full-width-header`.
- **Márgenes laterales:** 16 px en el móvil, 24 en tablet y 32 en escritorio.
- **Grilla de productos:** 2 columnas en el móvil (respeta `product_block_2_columns`), 3 desde 768 y 4 desde 992. El gap es de 12 px en el móvil y 24 en escritorio. Se reutilizan `row`/`col-*` de Bootstrap con `no-gutters` y padding propio. No se usa CSS grid nuevo donde Bootstrap ya resuelve.
- **Alineación:** los títulos de sección van alineados a la izquierda, con el enlace "Ver todo" a la derecha en la misma línea. El centrado se reserva para el logo y la franja oficial. El tema actual centra todo, y eso aplana la jerarquía.
- **Zonas táctiles:** mínimo 44×44 px. Los iconos del header tienen 44 px de área aunque el glifo mida `header_icons_size`.

---

## 6. Radios y bordes

| Token | Valor | Dónde |
|---|---|---|
| `--o-r-0` | 0 | Imágenes de producto, banners, slider y bloques de color de los caminos |
| `--o-r-xs` | 2 px | Botones, inputs, selects, etiquetas de oferta y agotado |
| `--o-r-pill` | 999 px | Solo contador del carrito y chips de filtro |
| `--o-r-full` | 50 % | Solo el sello "O" de distribuidor oficial |

- Los filetes son de 1 px `--o-line` y separan secciones y filas. Los inputs usan 1 px `--o-line-strong`, que cumple 3:1.
- Los bloques no llevan borde y sombra a la vez. Un bloque se separa por superficie (papel, perla, teal o tinta) o por filete, nunca por las dos cosas.

---

## 7. Elevación y sombras

Es una jerarquía de tres niveles. Lo plano es la norma.

| Nivel | Valor | Uso |
|---|---|---|
| `flat` | ninguna | Todo por defecto: tarjetas, banners, secciones |
| `raised` | `0 10px 24px -14px rgba(11,11,11,.35)` | Solo al pasar el cursor por la tarjeta de producto, y solo si `options.product_shadow` está activo (el comerciante lo tiene en `true`) |
| `overlay` | `0 24px 48px -16px rgba(11,11,11,.45)` | Drawer móvil, modal de búsqueda, dropdown del menú, toast |

- El header fijo no lleva sombra al hacer scroll: lleva un filete inferior de 1 px `rgba(255,255,255,.12)` sobre tinta.
- Se reemplaza la sombra actual `0 0 15px rgba(0,0,0,.1)` (difusa y en los cuatro lados) por `raised`, que es direccional.

---

## 8. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `--o-dur-fast` | 150 ms | Color y subrayado de enlaces, estado de botones |
| `--o-dur-base` | 240 ms | Acordeones del menú, `raised` de la tarjeta, cambio de imagen |
| `--o-dur-slow` | 400 ms | Apertura del drawer, transición del slider |
| `--o-ease` | `cubic-bezier(.2,.7,.2,1)` | Todo |

- **La tarjeta de producto no se eleva con `translateY`.** Al pasar el cursor, la imagen escala a 1,03 dentro de su marco (`overflow:hidden`) y aparece `raised`. Es el gesto de acercar el frasco.
- El slider conserva `slider_autoplay_speed` (5000 ms) y `slider_pause`. Los puntos son barras finas que se rellenan.
- `@media (prefers-reduced-motion: reduce)`: sin autoplay en Owl (se lee en `owl_carousel_options.liquid` con `window.matchMedia`), sin escala de imagen y con transiciones de 0 ms.
- No hay animaciones de entrada al hacer scroll, ni contadores animados, ni parallax.

---

## 9. Iconos e imágenes

- **Iconos:** Font Awesome 5.7.2, que ya está cargado. Usar solo la variante `fas` sólida, al tamaño de `header_icons_size`. Hay un icono por acción (buscar, carrito, cuenta, ubicación `fa-map-marker-alt`, WhatsApp `fab fa-whatsapp`). No hay iconos decorativos sobre títulos.
- **Sello oficial:** un SVG inline con un anillo de 1 px y el texto "DISTRIBUIDOR OFICIAL" en `eyebrow`, con una O didona compuesta en `--o-font-display` en el centro. No es el logo: es una pieza tipográfica. Mide 72 px en el móvil y 96 en escritorio. Aparece como máximo dos veces por página (franja de caminos y footer) y no gira.
- **Banners y slider del comerciante:** nunca se tapan. No llevan overlay, título encima ni recorte que corte el texto incrustado. `slider_background_opacity` sigue en 0. Para el móvil se añade una imagen alternativa opcional por slide (§10.4).
- **Fotos de producto:** cuadradas, con `object-fit: contain` sobre papel. Muchas son fotos de WhatsApp con fondo propio, y `cover` cortaría frascos y etiquetas.
- **Rendimiento:** el primer slide se carga eager; los demás slides y todos los banners llevan `loading="lazy"`, `width`/`height` declarados y `decoding="async"`. Hay banners de 2 a 6 MB en `theme/assets/library`: recomendar al comerciante que los suba optimizados.

---

## 10. Componentes

### 10.1 Franja oficial (topbar)
- Usa `--o-topbar-bg` y `--o-topbar-fg`. El texto es `options.topbar_text`, contenido del comerciante que no se reescribe.
- **Móvil:** deja de ser fija (`fixed-top` solo desde 992 px), con 12 px, una línea y `<br>` ocultos. Si el texto no cabe, se corta con elipsis. Sin marquesina.
- **Escritorio:** se ve en una línea. A la izquierda va un `eyebrow` con `options.official_label` ("Distribuidor oficial"); a la derecha, el enlace "Sucursales" con icono de ubicación.

### 10.2 Header
- La superficie es tinta (`--o-ink`). Los iconos y el texto van en `--o-on-ink`.
- **Móvil (< 992 px), 56 px de alto:** `[menú] [logo centrado] [ubicación] [buscar] [carrito]`. Cada objetivo mide 44 px y el logo tiene como máximo 36 px de alto. La ubicación enlaza a `options.path_visit_link`, para que llegar a la sucursal esté a un toque.
- **Escritorio:** tres zonas. A la izquierda, los **tres caminos** como enlaces de texto `ui` ("Tienda", "Cursos", "Sucursales"), que reemplazan los iconos sociales que hoy ocupan ese lugar (pasan al footer). Al centro, el logo. A la derecha, un campo de búsqueda visible (input con filete, no un icono que abre un modal), cuenta y carrito.
- El contador del carrito es una píldora `--o-teal` con texto `--o-on-teal`, 11 px y 700. Hoy usa `adc_button_color`.
- Header fijo: se respeta `options.fixed_header`. Si es "Top Bar", en escritorio queda fija la franja y el header.
- Verificar con una captura que `store.logo` tiene versión clara para fondo negro (el PNG de `library/` es negro sobre blanco).

### 10.3 Menú
- **Escritorio:** usa `--o-menu-bg` y `--o-menu-fg`, ítems `ui` y un filete inferior de 2 px `--o-teal` en hover y en el ítem activo. No cambia el fondo en hover (`menu_hover_bg` actual es casi igual al fondo).
  - El ítem cuya URL contiene `capacitaciones` se marca como **chip teal** (fondo `--o-teal`, texto `--o-on-teal`): es el único ítem con color.
  - El ítem que contiene `sucursales` lleva el icono de ubicación.
  - Los dropdowns usan papel con `overlay`, texto `--o-text`, 15 px y 400, con filas de 40 px.
  - Con unos 20 ítems el menú ocupa dos líneas. Se acepta con interlineado de 44 px y no se recurre al scroll horizontal. La limpieza del menú la hace el comerciante (§11).
- **Móvil (drawer):** se abre desde la izquierda, con un ancho de `min(88vw, 360px)`, papel y `overlay`.
  1. Arriba van **tres filas de camino** de 56 px: Comprar (papel con filete), Aprender (teal) y Visitar (tinta). Son las mismas superficies que en el home.
  2. Debajo, el buscador.
  3. Después, las categorías del menú en acordeón. Las filas miden 48 px, con un chevron a la derecha que gira 90° en 240 ms, y los hijos van indentados 16 px en `body-sm`.
  4. Al final: cuenta, redes y un enlace a WhatsApp (`social.whatsapp_url`).
  - El fondo de la página va en tinta al 55 %, se puede cerrar con Escape y el foco queda atrapado mientras el drawer está abierto.

### 10.4 Slider del home
- Ocupa todo el ancho y conserva la proporción de la imagen (`slider_responsive` en `true`). No lleva overlay.
- **Nueva opción `slider-N-mobile`** (archivo, opcional): si existe, se sirve con `<picture><source media="(max-width: 767px)">`. Sin ella, se usa la imagen de escritorio. Así el comerciante puede subir versiones 4:5 legibles (resuelve H15).
- Los puntos van **debajo** de la imagen, no encima: barras de 24×2 px en `--o-line-strong` y la activa en `--o-ink`. Las flechas solo aparecen en escritorio, con un botón de 44 px en papel.
- Si un slide tiene título (`title-slider-N`), se muestra debajo de la imagen y no sobre ella. Los del comerciante hoy están vacíos.

### 10.5 Tres caminos (componente nuevo, home)
Es la segunda pieza del home, justo bajo el slider. Cada camino tiene su propio material, **no son tres tarjetas iguales**:

| | Comprar | Aprender | Visitar |
|---|---|---|---|
| Superficie | Papel con filete superior de 2 px en tinta | `--o-teal` | `--o-ink` |
| Eyebrow | "Tienda online" en `--o-accent` | "Educación profesional" en tinta | "Región Metropolitana" en teal |
| Título (display, 28/36) | `path_shop_title` | `path_learn_title` | `path_visit_title` |
| Texto (`body-sm`) | `path_shop_text` | `path_learn_text` | `path_visit_text` |
| Acción | Enlace con flecha → | Botón tinta con texto papel | Enlace con flecha → en `--o-on-ink` |

- **Móvil:** tres filas apiladas a todo el ancho, de unos 120 px cada una. Título a la izquierda y flecha a la derecha; toda la fila es enlace.
- **Escritorio:** tres columnas en proporción 5/4/3. Comprar es la más ancha porque es el objetivo 1. El sello oficial se apoya en la esquina superior derecha de "Comprar".

### 10.6 Banners de categoría (`banners_home`)
- Título de sección: `eyebrow` "Comprar por categoría" y un `h2` en display. El ancla `id="categorias"` es el destino de "Comprar".
- Grilla de 2 columnas en el móvil y 4 en escritorio, con gap de 12/24. La imagen es cuadrada (`aspect-ratio:1/1`, `object-fit:cover`, porque los banners de categoría son fotos de ambiente).
- El título `title-banner-N` va **debajo** de la imagen, en `ui`, con una flecha que se desplaza 4 px en hover. No lleva texto sobre la imagen ni overlay.
- Si un banner está vacío, la celda no se dibuja (se quita el placeholder).

### 10.7 Tarjeta de producto (`list_product`)
Anatomía de arriba a abajo:
1. **Imagen** cuadrada `contain` sobre papel, sin borde ni radio. Etiquetas arriba a la izquierda, apiladas:
   - Oferta: fondo `--o-sale`, texto tinta mientras `sale_tag` sea #F44336, `ui` a 12 px, radio `xs`, texto "`sale_tag_text` −X%".
   - Agotado: papel con borde de 1 px en tinta y texto tinta "Agotado". La imagen baja a 0,55 de opacidad (o se pone en escala de grises si `not_available_img`).
2. **Marca:** solo se muestra si `show_brand` está activo **y** la marca no contiene "organic" (comparación con `downcase`). Así aparece "ALTERNATIVO" y desaparece la repetición (H7). Va en `eyebrow` y `--o-muted`.
3. **Nombre:** `product-name`, sin `truncate`, con un *clamp* de 2 líneas por CSS (`-webkit-line-clamp:2`) y el nombre completo en `title` (resuelve H6).
4. **Precio:** `price` en `--o-heading`. Con descuento: precio final en 700 y `price-old` tachado al lado. El "Desde" va en `body-sm` `--o-muted`.
5. **Acción** (si `show_add_to_cart`):
   - Móvil: un botón ADC a todo el ancho, de 44 px, con el texto "Agregar" e icono. Sin selector de cantidad (la cantidad es 1). Hoy el input y el botón de 40 px no caben en 170 px.
   - ≥ 768 px: selector de cantidad de 44 px y botón ADC en una fila.
   - Con variantes: botón secundario de contorno "Ver opciones" (no teal).
- **Variante curso:** se activa si el producto pertenece a `options.course_category_handle`, por defecto "capacitaciones" (detectarlo con `product.categories`; **verificar con la skill `jumpseller-liquid`**).
  - Lleva el eyebrow "Curso" sobre un chip `--o-teal` con texto `--o-on-teal` y la línea "Incluye kit · capacitación gratuita".
  - El botón dice `options.course_button_text` ("Inscribirme"), con estilo primario teal y texto tinta.
  - El flujo de compra no cambia.
- La tarjeta va sin borde ni fondo distinto del de la página. En hover se aplica `raised` (si `product_shadow`) y la imagen escala a 1,03.

### 10.8 Botones

| Variante | Clase | Fondo | Texto | Hover | Uso |
|---|---|---|---|---|---|
| Compra | `.btn-adc` | `--o-adc` | `--o-on-adc` | Fondo oscurecido con `filter: brightness(.9)`, sin cambiar a gris | Agregar al carrito; una por vista de producto |
| Primario | `.btn-primary` | `--o-teal` | `--o-on-teal` | `--o-btn-hover` con texto blanco | Inscribirme, acciones de formación, CTA de bloque |
| Secundario | `.btn-outline-secondary` | Transparente | `--o-heading` con borde de 1,5 px | Fondo tinta y texto papel | Ver opciones, Seguir comprando |
| Sobre tinta | `.btn-on-ink` | Papel | Tinta | Fondo teal | CTA dentro de "Visítanos" |
| Enlace | `.btn-link` | — | `--o-accent` subrayado | Subrayado de 2 px | "Ver todo →", "Cómo llegar" |

- Medidas: 48 px de alto en el móvil y 44 en escritorio. Padding de 0 20 px, `ui`, radio `xs`, sin sombra.
- **Foco visible:** `outline: 2px solid var(--o-heading); outline-offset: 2px`. Sobre tinta, el outline es `--o-on-ink`; sobre teal, tinta.
- Deshabilitado: opacidad de 0,45 y `cursor:not-allowed`, sin cambio de color.
- **Como máximo, un ADC y un primario por pantalla.** La jerarquía es: compra, luego primario, luego secundario.

### 10.9 Formación destacada (componente nuevo, home)
- Superficie `--o-pearl`. El bloque teal ya lo usa el camino Aprender, y repetirlo cansaría.
- **Columna de texto:** eyebrow `learn_eyebrow`, un `display` con `learn_title` y `learn_text` en `body`. Debajo, una fila con "Inscríbete por WhatsApp" (enlace a `wa.me/{{learn_whatsapp}}`, icono `fab fa-whatsapp`) y el botón primario `learn_cta_text` hacia `/capacitaciones`.
- **Columna de cursos:** hasta `learn_limit` tarjetas de producto en su variante curso, sacadas de la categoría `course_category_handle`. En el móvil van en un carrusel horizontal con scroll-snap nativo y 1,2 tarjetas visibles, sin Owl. Si Liquid no permite leer la categoría desde el home, la alternativa es mostrar `learn_image` (archivo opcional) y el CTA.
- Si `learn_image` existe, se muestra a la izquierda en escritorio, en 4:5 y sin overlay.

### 10.10 Visítanos (componente nuevo: home y footer)
- La superficie es `--o-ink` y el texto `--o-on-ink`. Lleva eyebrow "4 sucursales · Región Metropolitana" en teal y el `display` `branches_title`.
- **Lista** de 4 sucursales (opciones `branch_N_*`). Cada fila tiene:
  - El nombre en `h3`.
  - La dirección y la referencia en `body-sm`.
  - El horario, si existe.
  - Dos acciones de 44 px: "Cómo llegar" (`branch_N_maps`) y "WhatsApp" (`branch_N_whatsapp`, solo si está definido).
  - Las filas se separan con filetes de 1 px `rgba(255,255,255,.16)`.
- **Móvil:** filas apiladas. **Escritorio:** 4 columnas, con la Casa Matriz marcada con el eyebrow "Centro de capacitación".
- No lleva mapas incrustados (iframe), porque pesan y afectan el LCP. Se enlaza a Google Maps.
- En páginas que no son el home se muestra una versión compacta dentro del footer.

### 10.11 Ficha de producto
- **Móvil:**
  - Galería a todo el ancho, cuadrada, sobre papel. Las miniaturas pasan a ser puntos en una barra bajo la imagen; se ven como miniaturas de 64 px desde 768.
  - Debajo: marca (con la regla de §10.7), nombre en `h1` con Barlow 600 de 22 px (no Bodoni, porque los nombres son técnicos y largos) y `price-xl`.
  - Después: variantes, cantidad y ADC a todo el ancho de 52 px.
- **Escritorio:** dos columnas 7/5. La columna derecha es *sticky* (`top: header + 24px`) hasta la descripción.
- **Línea de confianza**, bajo el ADC y en `body-sm`, con icono de 16 px por ítem: `product_trust_text` ("Distribuidor oficial Organic Nails", "También en nuestras 4 sucursales" como enlace) y "¿Dudas? Escríbenos" como enlace a WhatsApp.
- **Descripción:** en `body`, con un máximo de 65ch y un título `eyebrow` "Descripción". Las tablas de `product.fields` llevan filetes y no `table-bordered`.
- **Variante curso:**
  - El ADC dice `course_button_text`.
  - Sobre el precio va el chip "Curso · incluye kit".
  - Bajo el ADC, un bloque perla con "Capacitación gratuita con la compra del kit" y la dirección de la Casa Matriz.
- El aviso de stock ("Solo quedan X unidades") va en `body-sm`, sin rojo. Las acciones de agotado (Contacto y Seguir comprando) usan el botón secundario.
- Botones de compartir: se dejan, pero en `--o-muted` con 44 px de área.
- Corregir H16 y los paréntesis que el JS añade al precio tachado.
- **Opcional (P3):** barra de compra fija abajo en el móvil. Requiere comprobar antes que no tape el botón de WhatsApp ni Wheelio, que son zonas sensibles.

### 10.12 Footer
- La superficie es `--o-footer-bg` y el texto `--o-footer-fg` (hoy #F9F9F9 y #333, que cumple 12:1).
- **Orden:**
  1. Bloque compacto **Visítanos** (§10.10), excepto en el home, donde ya está completo. Usa la superficie tinta para cerrar la página con la marca.
  2. Cuatro columnas en escritorio y acordeón en el móvil:
     - "Comprar": `menu.footer`.
     - "Aprender": enlace a capacitaciones y WhatsApp de inscripción.
     - "Contacto": correo y **cada teléfono como enlace `tel:+56…` separado**, partiendo `options.phone` por `-` (resuelve H8).
     - "Síguenos": las redes que hoy están en el header.
  3. Barra legal: copyright, logo pequeño o sello oficial y medios de pago (`payment_options`).
- `footer_description` se imprime con `newline_to_br` (H9).
- **Newsletter:** se oculta si `mailchimp_post_url` está vacío (H10).
- Títulos de columna en `eyebrow`, enlaces de 40 px de alto en el móvil.

### 10.13 Carrito (`templates/checkout/cart.liquid`, zona sensible)
- **Solo se aplican tokens, sin cambios de estructura ni de lógica**, y con aprobación explícita.
- Se aplican tipografía y precios `tabular-nums`. El resumen va en un panel `--o-pearl` sin borde. El botón "Pagar" es `.btn-adc` y "Seguir comprando", secundario.
- Las filas de producto llevan filete de 1 px y miniatura de 64 px. Los inputs de cantidad son de 44 px.
- Se prueba el flujo completo hasta la página de pago (sin pagar), según `docs/QUALITY-GATES.md`.

### 10.14 Formularios, toast y búsqueda
- **Inputs:** 48 px en el móvil, borde de 1 px `--o-line-strong` y radio `xs`. El foco es un borde de 2 px `--o-heading` (sin glow azul de Bootstrap). La etiqueta va siempre visible encima, en `body-sm` y 600.
- **Toast** (toastr): fondo `--o-toast`, texto tinta mientras `cart_notification_color` sea #28A745, nivel `overlay` y radio `xs`. Se muestra abajo al centro en el móvil, sin tapar el ADC.
- **Búsqueda:** en el móvil, el input va al inicio del drawer y también se abre desde el icono del header. En escritorio el campo es visible. El placeholder es "Busca color gel, limas, kits…", con términos reales del catálogo.

---

## 11. Decisiones pendientes para el humano

Ninguna de estas se aplica sin aprobación. Todas tocan valores del comerciante, fuentes cargadas o el contenido del menú.

1. **Fuentes (cambia las fuentes cargadas):**
   - Opción A (recomendada): `titles_font` = Bodoni Moda y `general_font` = Barlow. Requiere añadir ambas a las listas de `options.json` y cambiar dos valores en `settings.json`.
   - Opción B (solo desde el admin): `titles_font` = Abril Fatface y `general_font` = Montserrat (sin cambios).
2. **Color del botón de compra:** recomiendo `adc_button_color` en #0B0B0B (tinta, el frasco) en vez de rojo #E22323. Así el rojo queda solo para ofertas y hay una sola jerarquía. Si se mantiene el rojo, el sistema funciona (4,67:1).
3. **Color de oferta:** recomiendo `sale_tag` en #C62828 (5,6:1 con blanco). Mientras tanto, la etiqueta usa texto tinta.
4. **Color del toast:** recomiendo `cart_notification_color` en #0B0B0B o un verde más oscuro. Mientras tanto, el texto del toast va en tinta.
5. **Hover de enlaces:** recomiendo `links_color_hover` en #0F6E5F. El teal actual pasa a ser decorativo y el subrayado cubre la accesibilidad.
6. **Menú del admin:**
   - Sacar "Quienes Somos" y "Contacto" del menú principal y llevarlos al menú del footer.
   - Corregir "TUTORIALES ORGANIC", que apunta a `/`.
   - Poner "CAPACITACIONES" y "Puntos de Venta" al principio o al final para que el tratamiento especial tenga sentido.
7. **Sucursales:** confirmar la lista oficial, el WhatsApp de cada una (hoy solo se sabe que +56 9 9674 3900 es la Casa Matriz), los horarios y si se puede retirar en tienda. Sin confirmación no se promete retiro.
8. **Texto oficial:** confirmar la frase exacta ("Distribuidor oficial", "Distribuidor oficial Organic Nails en Chile") y si hay otras marcas representadas (en el catálogo aparece "ALTERNATIVO").
9. **Imágenes de slider para el móvil:** pedir al comerciante versiones 4:5 o 1:1 de los slides con texto, para subirlas en las nuevas opciones `slider-N-mobile`.
10. **Newsletter:** dar una URL de Mailchimp o desactivar `enable_subscribe`.

---

## 12. Prohibido

Son clichés concretos de este proyecto. Si aparece uno, `design-critic` rechaza.

**Color**
- Texto blanco sobre el teal #4EC0A6 (2,2:1). Tampoco teal como color de texto sobre papel.
- Copiar al marco los degradados teal-morado, los fondos iridiscentes u holográficos, los brillos o el glitter de los banners. Los banners pueden tenerlos; el tema no.
- Degradados morado-azul y cualquier degradado en botones, en el header o en las secciones.
- Rosa pastel "de belleza" como color base, rose gold o dorado metalizado para "lujo". Lo oficial se dice con orden y tipografía, no con foil.
- Gris (`--o-muted` o similar) sobre teal, tinta o rojo.
- Más de tres colores de botón en una vista.

**Tipografía**
- Inter, Roboto y Poppins como fuentes del tema. Montserrat como display.
- Fuentes manuscritas o "femeninas" de la lista del admin (Handlee, Architects Daughter, Poiret One) para títulos.
- Bodoni por debajo de 24 px, en mayúsculas sostenidas o en párrafos.
- Pasar los nombres de producto a minúsculas o a tipo título por CSS.
- `truncate` que corte la variante, el gramaje o el tamaño.

**Composición**
- Hero genérico tipo "Bienvenida a Organic Nails" sobre una foto de stock, o cualquier texto u overlay oscuro encima de los banners del comerciante, que ya traen su texto.
- Los tres caminos como tres tarjetas idénticas con un icono en un cuadrado redondeado sobre el título. Cada camino es un material distinto.
- Icono decorativo sobre cada título de sección.
- Tarjetas dentro de tarjetas: tarjeta de producto con borde dentro de una sección con fondo y borde.
- La misma sombra difusa en todo. Tarjetas que suben con `translateY` en hover.
- Todo centrado, con párrafos largos centrados.
- Iconos sociales en el header: compiten con buscar y carrito.
- Mapas de Google incrustados en el home.

**Interacción y contenido**
- Topbar en marquesina o ticker, contadores regresivos, "¡Últimas unidades!" inventado, contadores animados de alumnas o de ventas sin datos reales.
- Insignias de colores ("Nuevo", "Hot", "Top") y estrellas de valoración sin reseñas reales.
- Header con vidrio esmerilado (`backdrop-filter: blur`), parallax, scroll-jacking o animaciones de aparición al hacer scroll.
- Emojis en la interfaz del tema (las descripciones del comerciante pueden tenerlos; la UI no).
- Imágenes de stock o generadas por IA de uñas en lugar de las fotos del comerciante.
- Placeholders externos (`placehold.it`) o textos de relleno en producción.
- Justificar algo con "se ve moderno". Cada decisión cita la marca, a la manicurista que compra desde el móvil o el producto.

---

## 13. Plan de implementación

Orden por prioridad, en el orden de flujo de `CLAUDE.md` (header, home, listado, producto, footer, carrito). Cada fase es una rama `claude/…` o un commit pequeño, y lleva `node scripts/check-theme.mjs` y la revisión de `qa-auditor`.

**Notas transversales:**
- Las cadenas nuevas de la interfaz se escriben en español en el Liquid o en opciones, **no** en `locales/cl/theme.po`, porque las traducciones no se despliegan automáticamente.
- `settings.json` solo recibe los valores por defecto de las opciones nuevas. Los cambios de valores existentes (fuentes y colores) esperan a §11.

### Fase 0 · Fundaciones (P0)
| Archivo | Cambio |
|---|---|
| `theme/assets/color_pickers.css.liquid` | Bloque `:root` de §3.2. Las reglas existentes pasan a usar `var(--o-*)`. Se acota el `.btn:hover !important` global. |
| `theme/assets/organic.css` (nuevo) | Tokens fijos (espaciado, radios, sombras, movimiento), tipografía base, botones, foco y `prefers-reduced-motion`. Se carga **después** de `color_pickers.css` y antes de `fonts`. |
| `theme/templates/layout.liquid` | Un `<link>` a `organic.css`. No se toca Wheelio. |
| `theme/partials/fonts.liquid` | Pesos por rol, variables `--o-font-*`, h1 móvil al 80 %, `store_name` condicionado a `store.logo == empty`. |
| `theme/config/options.json` | Opciones de color nuevas (tabla siguiente). Añadir Barlow y Bodoni Moda a las listas de fuentes. |
| `theme/config/settings.json` | Solo los valores por defecto de las opciones nuevas. |

Opciones nuevas (grupo `colors`):
| Clave | Tipo | Nombre en el admin | Valor por defecto |
|---|---|---|---|
| `main_button_text_color` | color | Texto del botón principal | `#0B0B0B` |
| `adc_button_text_color` | color | Texto del botón Agregar al carrito | `#FFFFFF` |
| `accent_text_color` | color | Acento para textos y enlaces | `#0F6E5F` |

### Fase 1 · Header, franja y menú (P1)
| Archivo | Cambio |
|---|---|
| `theme/partials/header_area.liquid` | Estructura de §10.2: caminos a la izquierda en escritorio, icono de ubicación en el móvil, búsqueda visible en escritorio, redes fuera, topbar no fija en el móvil. |
| `theme/partials/navigation_menu.liquid` | Clases `is-learn` e `is-visit` según `item.url contains`. Mantener `include` recursivo. |
| `theme/partials/mobile_navigation.liquid`, `theme/partials/mobile_menu.liquid` | Drawer de §10.3 con las tres filas de camino arriba, acordeón y foco atrapado. |
| `theme/assets/main.js` | Apertura y cierre del drawer (Escape, `aria-expanded`, foco). Sin librerías nuevas. |
| `theme/assets/organic.css` | Estilos del header, el menú y el drawer. |

Opciones nuevas (grupo `header`):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `official_label` | input | `Distribuidor oficial` |

### Fase 2 · Home (P1)
| Archivo | Cambio |
|---|---|
| `theme/templates/home.liquid` | Orden: slider, tres caminos, categorías, formación, destacados, lo último, visítanos. Corregir H11 con `if` en vez de `case`. |
| `theme/partials/home_paths.liquid` (nuevo) | §10.5 |
| `theme/partials/home_learn.liquid` (nuevo) | §10.9 |
| `theme/partials/branches.liquid` (nuevo) | §10.10, con un parámetro de variante (`full` o `compact`) para reutilizarlo en el footer |
| `theme/partials/carousel_home.liquid` | `<picture>` con `slider-N-mobile`, `loading`, sin overlay. Corregir H12. |
| `theme/partials/owl_carousel_options.liquid` | Puntos debajo, flechas solo en escritorio, sin autoplay con `prefers-reduced-motion`. |
| `theme/partials/banners_home.liquid` | §10.6, `id="categorias"`, quitar `placehold.it` (H13), `loading="lazy"`. |

Opciones nuevas:

Grupo `home-slider`: `slider-1-mobile` … `slider-6-mobile` (tipo file, sin valor por defecto).

Grupo nuevo `home-paths` ("Inicio · Tres caminos"):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `paths_enabled` | checkbox | `true` |
| `path_shop_title` | input | `Comprar` |
| `path_shop_text` | input | `Insumos profesionales para manicuristas y estudios` |
| `path_shop_link` | input | `#categorias` |
| `path_learn_title` | input | `Aprender` |
| `path_learn_text` | input | `Cursos presenciales y online. Capacitación gratuita con la compra del kit del curso.` |
| `path_learn_link` | input | `/capacitaciones` |
| `path_visit_title` | input | `Visitar` |
| `path_visit_text` | input | `4 sucursales en la Región Metropolitana` |
| `path_visit_link` | input | `/sucursales` |

Grupo nuevo `home-learn` ("Inicio · Formación"):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `learn_enabled` | checkbox | `true` |
| `learn_eyebrow` | input | `Educación profesional` |
| `learn_title` | input | `Aprende con el distribuidor oficial` |
| `learn_text` | text | `Capacitación gratuita con la compra del kit de cada curso. Clases en Manuel Antonio Tocornal 1857, Santiago, y online.` |
| `learn_limit` | select (3, 4, 6) | `4` |
| `learn_cta_text` | input | `Ver todos los cursos` |
| `learn_whatsapp` | input | `56996743900` |
| `learn_image` | file | (vacío) |

Grupo nuevo `branches` ("Sucursales"). Los valores por defecto salen de `footer_description` y de `topbar_text`; están pendientes de confirmación (§11.7):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `branches_home` | checkbox | `true` |
| `branches_title` | input | `Visítanos` |
| `branch_1_name` | input | `Casa Matriz · Centro de capacitación` |
| `branch_1_address` | input | `Manuel Antonio Tocornal 1857, Santiago` |
| `branch_1_reference` | input | (vacío) |
| `branch_1_hours` | input | (vacío) |
| `branch_1_maps` | input | `https://www.google.com/maps/search/?api=1&query=Manuel+Antonio+Tocornal+1857+Santiago` |
| `branch_1_whatsapp` | input | `56996743900` |
| `branch_2_name` | input | `Ñuñoa` |
| `branch_2_address` | input | `Irarrázaval 3054, local 306B` |
| `branch_2_reference` | input | `Caracoles de Irarrázaval, salida Metro Chile-España` |
| `branch_2_hours` | input | (vacío) |
| `branch_2_maps` | input | `https://www.google.com/maps/search/?api=1&query=Irarrazaval+3054+Nunoa` |
| `branch_2_whatsapp` | input | (vacío) |
| `branch_3_name` | input | `Maipú` |
| `branch_3_address` | input | `Av. Cinco de Abril 33, local 1841` |
| `branch_3_reference` | input | `Mall Pumay` |
| `branch_3_hours` | input | (vacío) |
| `branch_3_maps` | input | `https://www.google.com/maps/search/?api=1&query=Av+Cinco+de+Abril+33+Maipu` |
| `branch_3_whatsapp` | input | (vacío) |
| `branch_4_name` | input | `Estación Central` |
| `branch_4_address` | input | `Campbell 3090, local 304` |
| `branch_4_reference` | input | `Portal Exposición` |
| `branch_4_hours` | input | (vacío) |
| `branch_4_maps` | input | `https://www.google.com/maps/search/?api=1&query=Campbell+3090+Estacion+Central` |
| `branch_4_whatsapp` | input | (vacío) |

### Fase 3 · Listado y tarjeta (P1)
| Archivo | Cambio |
|---|---|
| `theme/partials/list_product.liquid` | §10.7: marca condicional, nombre completo con clamp, ADC de una pieza en el móvil, variante curso, etiqueta de oferta con texto tinta. |
| `theme/partials/list_product_placeholder.liquid` | Misma anatomía. |
| `theme/partials/qty_buttons.liquid` | Stepper de 44 px; oculto en el móvil dentro de la tarjeta. |
| `theme/templates/category/Default.liquid`, `theme/templates/searchresults.liquid`, `theme/partials/category_filter.liquid`, `theme/partials/pagination.liquid` | Cabecera de categoría con h1 display alineado a la izquierda y contador de productos. Grilla de §5. Paginación con objetivos de 44 px. |
| `theme/partials/related_products.liquid` | Usa la misma tarjeta. Título "También te puede servir". |

Opciones nuevas (grupo `product-block`):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `course_category_handle` | input | `capacitaciones` |
| `course_button_text` | input | `Inscribirme` |
| `course_note` | input | `Incluye kit · capacitación gratuita` |

### Fase 4 · Ficha de producto (P2)
| Archivo | Cambio |
|---|---|
| `theme/templates/product/Default.liquid` | §10.11: columna sticky, línea de confianza, variante curso. Corregir H16 y los paréntesis del precio. No cambiar `addToCart`, `productVariantListener` ni `getProductOptions`. |

Opciones nuevas (grupo `product-page`):
| Clave | Tipo | Valor por defecto |
|---|---|---|
| `product_trust_text` | input | `Distribuidor oficial Organic Nails` |
| `product_trust_branches` | checkbox | `true` |

### Fase 5 · Footer (P2)
| Archivo | Cambio |
|---|---|
| `theme/partials/footer.liquid` | §10.12: Visítanos compacto, teléfonos separados (H8), `newline_to_br` (H9), newsletter condicionado (H10), redes. |
| `theme/partials/footer_menu.liquid`, `theme/partials/payment_options.liquid` | Estilos y objetivos de 40-44 px. |

Sin opciones nuevas: reutiliza `branches`.

### Fase 6 · Carrito y resto (P3, con aprobación)
| Archivo | Cambio |
|---|---|
| `theme/templates/checkout/cart.liquid` | Solo clases y tokens (§10.13). **Pedir aprobación antes.** Probar el flujo completo. |
| `theme/templates/contactpage.liquid`, `theme/templates/page/Default.liquid`, `theme/templates/customer/*.liquid`, `theme/templates/error.liquid` | Tipografía, inputs y botones del sistema. |
| `theme/partials/addtocart.liquid` | Estilo del toast (texto tinta). No cambiar la lógica. |

### Verificación por fase
- `qa-auditor`: 375, 768 y 1440 px, consola, contraste según la tabla de §3.3, zonas táctiles de 44 px, CLS ≤ 0,1, LCP del móvil no peor que la línea base (que todavía no existe: medirla antes de la Fase 2).
- `design-critic`: contra §10 y §12.
