# Reporte QA · línea base tienda en vivo · 2026-12-19
Commit: n/a (tienda publicada, no borrador) · URL: https://www.organicnailschile.com · Marca de build: no aplica (`theme-build` ausente, esperado: `build_info.liquid` aún no existe)

Capturas (ignoradas por git): `reports/2026-12-19-linea-base-live/*.png`
Método: Chrome DevTools MCP, viewports 375×812 (móvil, DPR 2), 768×1024 y 1440×900. Sin red limitada, así que los tiempos son optimistas y sirven solo como referencia relativa para comparar el borrador. No se añadió nada al carrito ni se envió ningún formulario.

Páginas: inicio `/`; categoría `/accesorios` (45 productos, muestra 16 por página); producto `/cep-suave-para-manicure` (en stock); `/aceite-de-cuticula-1` (agotado); `/search?q=gel`; `/cart` (vacío); `/contact`; `/customer/login`; 404 `/pagina-inexistente-qa`.
Cobertura: inicio, categoría, producto y carrito en los 3 viewports; búsqueda, contacto, login y 404 solo a 375.

| Severidad | Cantidad |
|---|---|
| P0 | 0 |
| P1 | 3 |
| P2 | 8 |
| P3 | 3 |

## Línea base de métricas (para comparar con el borrador)
| Página | Viewport | LCP (ms) | CLS | Scroll horizontal | Errores de consola |
|---|---|---|---|---|---|
| Inicio | 375 | 508 (banner PNG de 1,9 MB) | 0 | no | 1 (bloqueado por entorno) |
| Inicio | 768 / 1440 | 556 / 248 | 0 | no | idem |
| Categoría | 375 / 768 / 1440 | 212 / 216 / 508 | 0 | no | idem |
| Producto | 375 / 768 / 1440 | 312 / 224 / 204 | 0 | no | idem |
| Carrito vacío | 375 / 768 | 328 / – | 0 | no | idem |

Consola: el único error en todas las páginas es `ERR_TUNNEL_CONNECTION_FAILED` (x2) por `googletagmanager.com/gtag/js` y `dashboard.wheelio-app.com/api/wheelioapp/getsettings`. Son bloqueos de la red del entorno (fuera de la allowlist), no fallos del tema. En la 404 aparece además el 404 real esperado. No hay "Liquid error" visible en ninguna página. Ningún recurso del tema devuelve 404.

## Hallazgos

### [P1] Contraste insuficiente en el botón "VER OPCIONES" (2,23:1)
- Página / viewport: inicio, búsqueda, producto (relacionados), categoría · 375, 768 y 1440
- Evidencia: reports/2026-12-19-linea-base-live/home-375.png, busqueda-375.png
- Qué pasa: `a.btn.btn-primary.btn-block` con texto blanco sobre `rgb(78,192,166)` da 2,23:1. El umbral para botones es 3:1 y para texto de 14 px es 4,5:1.
- Causa probable: variable de color primario del comerciante en `theme/assets/color_pickers.css.liquid` (`options.*` del botón primario). Es un valor del admin, no del código.
- Sugerencia: oscurecer el verde o pasar el texto a oscuro. El rediseño debe mapear el color a variables CSS y garantizar AA.

### [P1] Banners del carrusel y del home pesan entre 1,8 y 6 MB
- Página / viewport: inicio · 375 (LCP móvil)
- Evidencia: home-375.png. Tamaños medidos con `curl`:
  - `Lanzamiento Colorgel Post Logo grande-05.jpg`: **5,8 MB**, 4500×5625 px, se muestra a 316×394 px.
  - `Más grande_ nueva imagen Organic Nails.png`: 2,0 MB (1937×812 px, mostrado a 375 px en móvil).
  - `¡Envío gratis en diciembre!.png`: 1,8 MB (1942×809 px). Es el elemento LCP.
  - `Ruta de Capacitación Diciembre (1).png`: 1,8 MB.
  - `WhatsApp Image 2026-06-08...jpeg` (1600×639) y `acrilico2.jpeg` (1080×1318): tamaño razonable pero sobredimensionados respecto a lo mostrado.
- Qué pasa: carga total de imágenes de más de 11 MB en el home. Además ninguna imagen del home usa `loading="lazy"` (0 de 39).
- Causa probable: imágenes subidas desde el admin en `theme/config/settings.json` (sliders y banners). El tema no las redimensiona. Plantilla: `theme/templates/home.liquid`.
- Sugerencia: pedir al comerciante que re-suba versiones optimizadas (<300 KB, WebP/JPG). En el tema, añadir `loading="lazy"` y `width`/`height` a lo que quede fuera del primer pliegue. Guardar estos tamaños como línea base: el borrador no debe empeorar.

### [P1] Menú móvil no operable con teclado ni con lector de pantalla
- Página / viewport: todas · 375 y 768
- Evidencia: reports/2026-12-19-linea-base-live/home-375-menu-abierto.png
- Qué pasa: el menú móvil abre y cierra correctamente al tocar (alterna `body.menuopen`). Pero el disparador es `div.nav-icon` (25×20 px) sin `tabindex`, sin `role`, sin `aria-label` ni `aria-expanded`: no se alcanza con Tab ni se anuncia. Es además una zona táctil de unos 25×20 px, y el panel `.mobilenav` queda fuera de pantalla sin `aria-hidden`.
- Causa probable: `theme/partials/` (header o menú móvil) y `theme/assets/main.js`. Se marca P1 por la regla "menú usable con teclado", aunque no llega a P0 porque el menú funciona con puntero.
- Sugerencia: convertirlo en `<button aria-expanded aria-controls aria-label>` de al menos 44×44.

### [P2] Sin `<h1>` en inicio y contacto; dos `<h1>` en las fichas de producto
- Página / viewport: inicio, contacto (0 h1); producto (2 h1, el segundo es la descripción "TRATAMIENTOS PARA APLICACIÓN EN UÑAS", cuyo texto viene del comerciante) · todos
- Evidencia: home-375.png, contacto-375.png, producto-instock-375.png
- Causa probable: `theme/templates/home.liquid`, `theme/templates/contactpage.liquid`, `theme/templates/product/`.
- Sugerencia: añadir un h1 (puede ser visualmente oculto) en inicio y contacto.

### [P2] Saltos de jerarquía de encabezados
- Página / viewport: todas
- Qué pasa: inicio `h5 h3 … h2 h4 … h5`: empieza en h5 (barra superior) y salta de h2 a h4. Categoría, producto, búsqueda, login y carrito empiezan en h5 y saltan a h4 o h5, con 1 o 2 saltos por página.
- Causa probable: footer y cabecera con `h5`; tarjetas de producto con `h4` sin h3 previo. `theme/partials/list_product.liquid`, footer y header en `theme/partials/`.

### [P2] Zonas táctiles menores de 44 px
- Página / viewport: todas · 375 (36 elementos en inicio, 31 en producto, 24 en categoría)
- Evidencia: home-375.png, categoria-375.png
- Qué pasa:
  - Contador del carro del header: 44×19 px.
  - Puntos del carrusel `owl-dot`: 14×14 px.
  - Nombres de producto: 19 o 38 px de alto.
  - Enlaces del footer: 26 px de alto (ancho completo).
  - Botón de mostrar contraseña del login: 30×26 px.
  - Botón de enviar del newsletter: 14×44 px (muy estrecho).
  - Icono de compartir por WhatsApp en la ficha: 14×19 px.
  - Flechas del carrusel de producto: 40×40 px.
- Causa probable: `theme/assets/app.css`, `theme/assets/main.js` (Owl), `theme/partials/list_product.liquid`.

### [P2] Imágenes `alt=""` en los banners del home
- Página / viewport: inicio · todos
- Qué pasa: 5 imágenes con alt vacío; son banners enlazados (sección "layer" del slider) que cargan imágenes con un enlace, así que el enlace queda sin nombre accesible. El resto de las imágenes tiene alt.
- Causa probable: `theme/templates/home.liquid` (slider y banners con textos desde `settings.json`).

### [P2] Contraste del precio "Desde" (3,54:1) y del texto "* Campos obligatorios" (4,0:1)
- Página / viewport: inicio, búsqueda, categorías con variantes (`span.from_price`, gris `#888` sobre blanco); contacto (`p.required`, rojo puro sobre blanco) · todos
- Evidencia: busqueda-375.png, contacto-375.png
- Causa probable: `theme/assets/app.css` (`.from_price`) y contacto.

### [P2] Página 404 sin tema
- Página / viewport: `/pagina-inexistente-qa` · 375
- Evidencia: reports/2026-12-19-linea-base-live/404-375.png
- Qué pasa: responde 404 con el texto plano "Página no encontrada.", sin cabecera, pie, `<title>` ni meta viewport. Existe `theme/templates/error.liquid`, pero la tienda no lo usa para este caso.
- Causa probable: Jumpseller sirve este texto fuera del layout. Verificar si `error.liquid` se aplica a otros errores; puede no ser controlable desde el tema.
- Sugerencia: confirmar con el humano si es una limitación de la plataforma antes de gastar esfuerzo.

### [P2] Sin botón flotante de WhatsApp; la ficha de producto solo ofrece un icono diminuto
- Página / viewport: producto · 375, 768, 1440
- Evidencia: producto-instock-375.png
- Qué pasa: no hay elementos `position: fixed` con WhatsApp. Los enlaces de WhatsApp son: el icono de compartir (14×19 px, `whatsapp://send?text=…`), el enlace del footer (26×29 px) y uno dentro del panel móvil. Si el comerciante espera un botón de contacto visible, no existe en la línea base. Si el comportamiento esperado es otro, este es el valor de referencia para G1 ("se dejó de ver el botón de WhatsApp").
- Zona sensible (CLAUDE.md, regla 5): solo cambios visuales con aprobación.

### [P2] Ficha agotada sin botón de compra y sin aviso destacado (`/aceite-de-cuticula-1`)
- Página / viewport: producto agotado · 375
- Evidencia: reports/2026-12-19-linea-base-live/ (capturas del producto agotado no guardadas; el viewport inicial se revisó en pantalla)
- Qué pasa: muestra "Agotado" con enlaces "Contáctanos" y "Continúa Comprando" al final, tras la descripción y los selectores de aroma y ML, que siguen visibles y parecen interactivos pese a no haber stock. Es un detalle de UX, no una regresión.
- Causa probable: `theme/templates/product/`.

### [P3] Cabecera superior con 4 líneas de texto en móvil
- Página / viewport: todas · 375
- Evidencia: home-375.png
- Qué pasa: la barra con "ORGANIC NAILS CHILE OFICIAL, Centro de Distribución y Capacitación, Casa Matriz…" ocupa unos 105 px de alto, lo que empuja el contenido principal más abajo del primer pliegue. Texto editable por el comerciante.

### [P3] Cuadrícula de categorías del home con huecos y títulos que se superponen a las imágenes
- Página / viewport: inicio · 375
- Evidencia: home-375.png
- Qué pasa: hay una celda vacía junto a "EQUIPOS", y los rótulos con fondo translúcido cubren parte de las imágenes y de su texto.

### [P3] Categoría muestra 16 de 45 productos y no se verificó la paginación
- Página / viewport: `/accesorios` · todos
- Qué pasa: 16 tarjetas de 45 productos. No se localizó control de paginación con la clase `.pagination` (la comprobación devolvió vacío); puede ser carga por scroll o botón. Verificar manualmente antes del rediseño del listado.

## Hallazgos no concluyentes o no verificados
- **Producto con descuento:** ningún producto de los 370 del snapshot tiene `discount > 0` en la tienda en vivo (se comprobó el valor `discount:` del JSON embebido en cada ficha, y la clase `product-block-discount` en las categorías del menú). No fue posible auditar una ficha con descuento ni la etiqueta `status-tag sale`. El gate de "precio con descuento" debe probarse con un dato de prueba o con un producto que el humano ponga en oferta.
- **Agregar al carrito:** no se probó (restricción de la tarea). El botón `Añadir al Carro` existe (345×44 px, habilitado) en la ficha en stock y 44 px de alto en los relacionados.
- **Foco visible:** al enfocar por script los primeros 40 elementos interactivos de la ficha, todos tienen outline o box-shadow. No se hizo prueba con teclado real; conviene repetirla en el borrador.
- **Carrusel del home:** existe (Owl, 5 puntos); no se verificó el avance automático ni el deslizamiento táctil.
- **LCP/CLS:** medidos con `PerformanceObserver` sin limitación de red ni de CPU. Sirven como línea base relativa. CLS = 0 en todas las páginas medidas.
- **Wheelio y Google Analytics:** bloqueados por el entorno; no se pudo ver el pop-up de Wheelio ni su efecto sobre CLS o zonas táctiles.

## Gate G1 (línea base): sin P0; 3 P1 preexistentes en la tienda en vivo
Estos P1 son el estado actual del comerciante y sirven de referencia: el borrador debe no empeorar LCP ni consola y, idealmente, resolverlos (contraste del botón primario, peso de banners, menú accesible).
