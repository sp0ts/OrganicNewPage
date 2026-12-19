# Organic Nails Chile · tema Jumpseller

Rediseño visual del tema de https://milu-spa.jumpseller.com (dominio público: organicnailschile.com).
El alcance es estético y de interfaz, incluidas funciones especiales de UI. **No** se tocan productos, categorías, pedidos ni clientes.

## Stack real (léelo antes de proponer nada)
- Tema "Simple (copia)" de Jumpseller. El Liquid se procesa **en los servidores de Jumpseller**: no hay servidor local, build ni tests de unidad.
- Por CDN, cargados en `theme/templates/layout.liquid`: Bootstrap 4.3.1, jQuery 3.4.1, Font Awesome 5.7.2, Owl Carousel 2 y toastr.
- Tipografías: WebFont loader en `theme/partials/fonts.liquid`. Colores: variables `options.*` en `theme/assets/color_pickers.css.liquid`. CSS base: `theme/assets/app.css`.
- Es un tema clásico, sin `components/`. Los ajustes del comerciante se definen en `theme/config/options.json` y sus valores están en `theme/config/settings.json`.
- Este tema usa `{% include %}`: los menús son recursivos y dependen de compartir el scope. Mantén `include` aquí y no migres a `render` en bloque.
- El Liquid de Jumpseller no es el de Shopify:
  - Se usa `category`, no `collection`.
  - Se usa `product.discount`, no `compare_at_price`.
  - Las traducciones están en `theme/locales/cl/theme.po`.
  - Ante la duda, usa la skill `jumpseller-liquid`.

## Mapa del repo
- `theme/`: lo único que se sube a la tienda.
- `data/store.json`: snapshot público de la tienda (menú, categorías, productos y páginas). Sirve para prototipos y para elegir páginas de prueba. Solo lectura.
- `PRODUCT.md` y `DESIGN.md`: contexto de producto y sistema visual, en formato impeccable. Si no existen, el primer paso es crearlos (ver `docs/WORKFLOW.md`, Tarea 0).
- `docs/WORKFLOW.md`: método de trabajo, despliegue, publicación y vuelta atrás.
- `docs/QUALITY-GATES.md`: criterios de aprobación y plantilla de reporte.
- `docs/SKILLS.md`: skills instaladas y opcionales.
- `scripts/check-theme.mjs`: validación estática del tema.
- `scripts/jumpseller-sync.mjs`: despliegue al tema borrador. Solo lo ejecuta GitHub Actions.
- `reports/`: reportes de auditoría. Las capturas no se suben al repo.

## Reglas de oro
1. **Desde aquí nunca se publica en vivo.** Publicar es que un humano pulse "Aplicar" en el admin de Jumpseller.
2. Los cambios llegan a la tienda solo así: push a una rama `claude/**`, luego GitHub Actions, luego el **tema borrador**. No instales ni ejecutes el CLI de Jumpseller ni llames a su API desde la sesión.
3. Sin credenciales en el repo ni en el tema: `theme/assets` es público. Si ves algo con forma `hex:hex` (de 32 a 50 caracteres cada parte), detente y avisa.
4. `theme/config/settings.json` guarda contenido del comerciante: textos, sliders, banners, sucursales y teléfonos. Solo se edita para añadir valores por defecto de opciones nuevas. Nunca reescribas lo existente sin pedirlo.
5. Hay zonas sensibles:
   - `theme/templates/checkout/*` (carrito, pago y confirmación).
   - El script de Wheelio en `layout.liquid`.
   - El botón de WhatsApp y la multimoneda.

   Ahí solo se hacen cambios visuales, con aprobación explícita y probando el flujo completo.
6. El despliegue solo sube archivos de **texto**. Para imágenes nuevas, usa SVG inline o las imágenes existentes, o pide al humano que las suba desde el admin.
7. Los colores y fuentes que el comerciante controla desde el admin deben seguir funcionando. Mapea `options.*` a variables CSS en vez de escribir valores fijos.
8. Sin evidencia no hay aprobación: capturas del borrador y la checklist de `docs/QUALITY-GATES.md`.
9. Una rama por objetivo y commits pequeños con mensaje en español.

## Comandos
- Validar el tema antes de cada commit: `node scripts/check-theme.mjs`.
- Desplegar: haz push a tu rama `claude/**`. El workflow `.github/workflows/jumpseller.yml` sube los archivos cambiados al tema borrador.
- Vista previa del borrador: https://www.organicnailschile.com/?preview=eyJfcmFpbHMiOnsiZGF0YSI6MTA1NTAxOSwiZXhwIjoiMjAyNi0xMi0yMlQxOTowNDo0Ny40NDFaIiwicHVyIjoidGhlbWUvcHJldmlldyJ9fQ--50048d492e2cef47e6488e031d60d5e6ee52533f7f9bd18cdee1a77b5745e788. Mientras no se reemplace este texto, pide la URL al humano.
- Comprobar que el borrador ya tiene tu commit: la vista previa debe incluir `<meta name="theme-build" content="<sha del commit>">`. Esto funciona solo cuando exista `theme/partials/build_info.liquid` (ver Tarea 0).

## Equipo de agentes (`.claude/agents/`)
| Agente | Modelo · esfuerzo | Cuándo |
|---|---|---|
| Sesión principal (orquestador) | Opus 5.5 · high para rediseños, medium para ajustes | Siempre: entiende, planifica, delega, integra, hace push |
| `design-director` | Opus 5.5 · high | Antes de cualquier cambio estético relevante. Define dirección, tokens y reglas anti-IA, y escribe `DESIGN.md` |
| `theme-builder` | Sonnet 5.5 · high | Implementa en `theme/`. Es el **único** que escribe en `theme/` |
| `qa-auditor` | Sonnet 5.5 · medium | Tras cada despliegue: navegador sobre la vista previa, viewports, consola, accesibilidad y rendimiento |
| `design-critic` | Opus 5.5 · high | Antes de pedir la publicación: crítica estética contra `DESIGN.md` |

- `theme-builder` nunca corre en paralelo consigo mismo, porque hay un solo tema borrador.
- `qa-auditor` y `design-critic` pueden correr en paralelo después de un despliegue.
- La revisión de código del PR se hace con `/code-review`.

## Flujos
- **Nueva estética:**
  1. Auditar el estado actual: `qa-auditor` y `design-critic` sobre la tienda en vivo.
  2. `design-director` define la dirección. Si hace falta, prototipo HTML con `data/store.json`, como artifact.
  3. Aprobación humana.
  4. `theme-builder` construye por secciones: header, home, listado, producto, footer y carrito.
  5. Push y despliegue.
  6. `qa-auditor` y `design-critic` revisan.
  7. Correcciones y PR.
- **Función especial de interfaz:** `theme-builder` (JS, CSS y Liquid acotados), despliegue y `qa-auditor`. Suma `design-critic` si cambia la apariencia.
- **Ajuste puntual:** `theme-builder`, despliegue y `qa-auditor` en el viewport afectado.

## Cuándo preguntar al humano
- Antes de tocar el checkout.
- Antes de cambiar valores existentes de `settings.json`.
- Antes de quitar funciones o apps.
- Antes de añadir dependencias por CDN o de cambiar las fuentes cargadas.
- Si la vista previa no refleja el commit tras 5 minutos.
- Si la dirección visual tiene más de una opción razonable.
