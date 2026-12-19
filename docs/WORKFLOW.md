# Método de trabajo

## Recomendación
Trabaja en **sesiones de Claude Code en la nube** sobre este repo. Las abres desde Claude Desktop (pestaña Code), en casa o en la oficina, o desde claude.ai/code.

- **Mismo entorno en todas partes.** La sesión vive en la nube y la retomas desde cualquier equipo. No necesitas instalar Git, Node ni el CLI de Jumpseller.
- **Las credenciales de Jumpseller nunca entran a la sesión de Claude.** Viven como *Secrets* de GitHub y solo las usa GitHub Actions.
- **Cada push despliega solo al tema borrador.** La tienda en vivo no cambia hasta que tú pulses «Aplicar» en el admin.

```
Tú (Desktop o claude.ai/code · casa u oficina)
   │ pides el cambio
   ▼
Sesión en la nube ──commit + push──▶ GitHub, rama claude/...
                                          │ GitHub Actions (jumpseller.yml)
                                          ▼
                          Jumpseller: TEMA BORRADOR ──▶ vista previa (?preview=)
                                          │                  ▲
                                          │      qa-auditor y design-critic la revisan con Chrome
                                          ▼
                       Tú pulsas «Aplicar» en el admin ──▶ tienda en vivo
```

---

## Configuración inicial (una sola vez)

### 1. Repo
1. Fusiona en `main` el PR que trae este kit. Trae también el tema y `data/`. Desde ese momento, `main` = lo publicado.
2. GitHub → Settings → Actions → General: activa **Allow GitHub Actions to create and approve pull requests**. Solo hace falta para el modo `pull-live`.

### 2. Credenciales de Jumpseller (en GitHub, nunca en el repo)
1. En el admin de Jumpseller, abre la sección de API Tokens de tu cuenta (`https://milu-spa.jumpseller.com/admin/accounts`) y copia el **Login Key** y el **Auth Token**. Dan acceso total a la tienda: trátalos como una contraseña.
2. En GitHub → Settings → Secrets and variables → Actions:
   - **Secrets:** `JUMPSELLER_LOGIN_KEY` y `JUMPSELLER_AUTH_TOKEN`.
   - **Variables:** `JUMPSELLER_STORE` = `milu-spa.jumpseller.com`.
3. Ve a Actions → «Jumpseller · tema borrador» → *Run workflow* y elige `check`. Debe listar los temas de la tienda.

### 3. Tema borrador
1. En el admin → Temas, comprueba que hay espacio: caben como máximo **4 temas secundarios** además del publicado.
2. Ejecuta *Run workflow* → `import`. Crea un tema nuevo idéntico a `theme/`.
3. En el admin, renómbralo **«Borrador Claude»** y copia su id. Aparece en el resumen del workflow y en la URL del editor: `/admin/themes/editor/<id>`.
4. Crea la variable `JUMPSELLER_DRAFT_THEME_ID` con ese id y vuelve a ejecutar `check`. Debe decir «OK: el borrador es…».

### 4. Vista previa
1. En el admin → galería de temas → «Borrador Claude» → *Vista previa*. Copia la URL, que lleva `?preview=`.
2. Ábrela en una ventana de incógnito:
   - **Si carga sin iniciar sesión:** guárdala en la variable `JUMPSELLER_PREVIEW_URL` y en `CLAUDE.md`, reemplazando `URL_PENDIENTE`.
   - **Si pide iniciar sesión:** Claude no podrá ver el borrador. Plan B: tú revisas en el móvil y Claude audita el código y la tienda en vivo.
3. El repo es público, así que quien tenga la URL podrá ver el borrador. Solo el diseño: no da acceso a datos ni al admin.

### 5. Entorno de claude.ai/code
En la configuración del entorno de la sesión:
- **Red:** elige *Limited*, deja marcado *Allow package managers* y añade estos dominios en *Allowed domains*:
  ```
  *.jumpseller.com
  organicnailschile.com
  www.organicnailschile.com
  stackpath.bootstrapcdn.com
  use.fontawesome.com
  cdnjs.cloudflare.com
  cdn.jsdelivr.net
  ajax.googleapis.com
  fonts.googleapis.com
  fonts.gstatic.com
  wheelioapp.azureedge.net
  ```
- **No pongas credenciales de Jumpseller en las variables del entorno.** Cualquiera que use el entorno puede leerlas, y Claude no las necesita.
- **Modelo de la sesión:** Opus 5.5. Esfuerzo *high* para rediseños y *medium* para ajustes.

### 6. Tarea 0 (primera sesión en la nube)
Escribe en la sesión: «Ejecuta la Tarea 0 de docs/WORKFLOW.md». La sesión hará esto:
1. `bash scripts/vendor-skills.sh` y commit de `.claude/skills/`. Si `/impeccable` no aparece después, abre una sesión nueva.
2. Crea `theme/partials/build_info.liquid` con `<meta name="theme-build" content="local">` y añade `{% include 'build_info' %}` en `theme/templates/layout.liquid`, justo después de `{% include 'og_meta_tags' %}`. El workflow reemplaza ese valor por el SHA del commit en el borrador.
3. `/impeccable init`, que genera `PRODUCT.md`. Las preguntas las contestas tú.
4. `/impeccable document`, que genera `DESIGN.md` con el estado actual.
5. El `qa-auditor` audita la tienda en vivo y deja el reporte de línea base en `reports/`.
6. Push, y comprobación de que la vista previa del borrador muestra la marca de build.

---

## Ciclo de trabajo
1. Abre una sesión en la nube sobre el repo y pide el cambio. Por ejemplo: «Rediseña el header y el menú móvil siguiendo DESIGN.md».
2. Claude trabaja en una rama `claude/...`, valida con `node scripts/check-theme.mjs` y hace push.
3. GitHub Actions sube los archivos cambiados al borrador. Tarda alrededor de un minuto.
4. El `qa-auditor` y el `design-critic` revisan la vista previa. Revísala tú también en el móvil.
5. Iteran hasta que apruebes. Después: PR a `main`, `/code-review` y merge.

**Una rama activa a la vez:** hay un solo borrador, así que manda el último push. Si el borrador quedó desfasado, ejecuta `full`.

## Publicar y volver atrás
1. Ejecuta `pull-live` por si se tocó algo en el admin desde la última vez, y fusiona su PR (ver la sección siguiente).
2. Fusiona tu PR en `main` y ejecuta `full`, para que el borrador quede igual a `main`.
3. Revisa la vista previa una última vez.
4. En el admin → Temas → «Borrador Claude» → **Aplicar**.

- **Volver atrás:** el tema que estaba publicado queda como secundario y es tu respaldo. Para revertir, pulsa «Aplicar» en él.
- **Siguiente ciclo:** ejecuta `import` desde `main` para crear un borrador nuevo y actualiza `JUMPSELLER_DRAFT_THEME_ID` y `JUMPSELLER_PREVIEW_URL`. Borra los respaldos viejos para no pasar de 4 temas.
- **Imágenes subidas en el admin:** si subiste imágenes nuevas al tema publicado después del último `pull-live`, súbelas también al borrador antes de aplicar. La exportación no trae imágenes.

## Cambios hechos en el admin
Jumpseller guarda textos, sliders, banners y colores en `theme/config/settings.json`. Si alguien los cambia en el admin, el repo queda desactualizado. Para traerlos:
1. Ejecuta *Run workflow* → `pull-live`. Se abre un PR desde una rama `sync/tienda-...`.
2. Revisa sobre todo `theme/config/settings.json` y fusiona.
3. Fusiona `main` en tu rama de trabajo.

## Artifacts: para qué usarlos
- **Direcciones de diseño:** el `design-director` presenta 2 o 3 propuestas visuales para elegir.
- **Prototipo HTML con productos reales** de `data/store.json`: sirve para decidir antes de tocar Liquid y para mostrarlo a otras personas.
- **Reporte antes/después** con las capturas del `qa-auditor`.

Si la sesión en la nube no ofrece artifacts, haz esa parte en una sesión local de Claude Desktop o en un chat de claude.ai. Basta con `data/store.json`; no hace falta Git.

## Límites conocidos
- El despliegue automático solo sube texto: Liquid, CSS, JS, JSON y SVG. Las imágenes y las traducciones (`locales/`) se suben por el admin o con `import`.
- Los endpoints `/v1/themes/*` son los que usa el CLI oficial, pero no están en la documentación pública de la API. Si Jumpseller los cambia, el workflow fallará con un error claro.
- El CLI oficial está en v0.1.0 y no está publicado en npm. El workflow lo instala desde GitHub en un commit fijo.
- Caben como máximo 4 temas secundarios.
- Hay banners de 2 a 6 MB en `theme/assets/library`. Optimizarlos y volver a subirlos desde el admin es una mejora de velocidad inmediata.

## Opcional: sesiones locales en Claude Desktop
Requieren Git for Windows y Node en cada equipo, y clonar el repo. En Windows, si el MCP del navegador no arranca, cambia en `.mcp.json` `"command": "npx"` por `"command": "cmd"`, con `"/c", "npx"` al inicio de `args`.
