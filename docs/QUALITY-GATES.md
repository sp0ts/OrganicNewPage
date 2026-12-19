# Quality gates

Solo se pulsa «Aplicar» en el admin cuando pasan los cuatro gates.

| Gate | Quién | Pasa si |
|---|---|---|
| G0 · Automático | GitHub Actions | `check-theme` termina sin errores, el workflow está en verde y la marca de build del borrador es igual al commit |
| G1 · Técnico | `qa-auditor` | No hay hallazgos P0 ni P1 |
| G2 · Estético | `design-critic` | El veredicto es «Aprobado» |
| G3 · Humano | Tú | Revisaste la vista previa en móvil y escritorio, y aprobaste el PR |

## Severidades
- **P0 (bloqueante):**
  - Página rota o en blanco, o «Liquid error» visible.
  - Agregar al carrito o el checkout no funcionan.
  - El menú móvil no se puede usar.
  - Se perdió contenido del comerciante.
  - Hay una credencial expuesta.
- **P1 (grave):**
  - Scroll horizontal a 375 px.
  - Contraste menor que 4.5:1 en texto o menor que 3:1 en botones e iconos.
  - CLS mayor que 0.25.
  - LCP móvil más de un 20 % peor que la línea base.
  - Un error de consola nuevo.
  - Imagen principal deformada.
  - Se dejó de ver el botón de WhatsApp o el precio con descuento.
- **P2 (medio):**
  - Inconsistencias con `DESIGN.md`.
  - Zonas táctiles de menos de 44 px.
  - Saltos de jerarquía.
  - Foco poco visible.
  - Imágenes sin `alt`.
- **P3 (pulido):** alineaciones, microinteracciones y textos.

## Umbrales
- **Contraste:** WCAG 2.2 AA.
- **CLS:** 0.1 como máximo.
- **LCP móvil:** no peor que la línea base. Mide primero la tienda en vivo.
- **Scroll horizontal:** ninguno, ni a 375, ni a 768, ni a 1440 px.
- **Zonas táctiles:** mínimo 44×44 px en móvil.
- **Movimiento:** se respeta `prefers-reduced-motion`.
- **Consola:** ningún error nuevo respecto de la línea base.

## Páginas mínimas por auditoría
- Inicio y una categoría con muchos productos.
- Un producto con descuento y otro sin descuento.
- Búsqueda, carrito, contacto, login de cliente y 404.
- El checkout completo, solo si se tocó.

## Plantilla `reports/<AAAA-MM-DD>-<rama>/REPORTE.md`
```markdown
# Reporte QA · <rama> · <fecha>
Commit: <sha> · Vista previa: <url> · Marca de build: OK / NO

| Severidad | Cantidad |
|---|---|
| P0 | 0 |
| P1 | 0 |
| P2 | 0 |
| P3 | 0 |

## Hallazgos
### [P1] <título corto>
- Página / viewport: producto · 375
- Evidencia: reports/<carpeta>/producto-375.png
- Qué pasa: …
- Causa probable: theme/assets/organic.css (.product-block)
- Sugerencia: …

## Gate G1: APROBADO / NO APROBADO
```

## Definition of Done
- Pasan los gates G0 a G3.
- El PR explica qué cambió y qué riesgos tiene, e incluye capturas o el enlace al artifact antes/después.
- `DESIGN.md` está actualizado si cambió el sistema visual.
- Los valores existentes de `settings.json` siguen intactos.
- No hay cambios en el checkout sin aprobación.
