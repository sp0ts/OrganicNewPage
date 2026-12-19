# Skills y herramientas

Estado verificado el 19-dic-2026 con la API de GitHub. Las estrellas miden popularidad del repo, no la calidad de una skill concreta.

## En el repo (`.claude/skills/`, instaladas con `scripts/vendor-skills.sh`)
Van commiteadas a commits fijos. Así funcionan igual en la nube, en Claude Desktop y en GitHub Actions.

| Skill | Origen | Para qué | Agentes |
|---|---|---|---|
| `jumpseller-liquid` | [Jumpseller/ai](https://github.com/Jumpseller/ai), oficial, MIT | Objetos, filtros y estructura del Liquid de Jumpseller. Evita que se escriba Liquid de Shopify | theme-builder, design-director |
| `jumpseller-cli` | Jumpseller/ai | Referencia del CLI oficial (export, import, watch) | Consulta del orquestador |
| `frontend-design` | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official), Apache-2.0 | Dirección visual con carácter, sin los valores por defecto de plantilla | design-director, theme-builder |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) v4.13, Apache-2.0, ~128k★ | `init`/`document` (PRODUCT.md, DESIGN.md), `critique`, `audit` P0–P3, `polish`, `bolder`, `quieter` y detector de "slop" | design-director, qa-auditor, design-critic |

**Por qué estas:** impeccable nació como extensión de frontend-design, así que se complementan sin contradecirse. Las de Jumpseller son la única fuente fiable sobre su Liquid.

## Navegador
- **`chrome-devtools-mcp` 1.17.0** ([ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp), Google, ~64k★). Está configurado en `.mcp.json`, en modo headless y aislado. Permite capturas, consola, red, trazas de rendimiento y emulación de viewport.
- En la nube usa el Chrome del entorno. Si no lo encuentra, añade `"--executablePath", "/usr/bin/google-chrome"` a `args`.

## Opcionales
- **`emil-design-eng`** ([emilkowalski/skills](https://github.com/emilkowalski/skills), MIT, ~67k★): animación, estados hover y press, y microinteracciones. Instálala con `bash scripts/vendor-skills.sh --with-optional`.
- **[jakubkrehel/skills](https://github.com/jakubkrehel/skills)** (~14k★): `viewport-audit` (todos los anchos, con capturas antes/después) y `better-interface` (revisión integral). Son comandos manuales para ti en sesiones locales:
  ```
  /plugin marketplace add jakubkrehel/skills
  ```
  ```
  /plugin install interfaces@interfaces
  ```
- **[addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills)** (~3k★): Lighthouse, Core Web Vitals y SEO. Sin cambios desde agosto de 2026.

## No conectar en este proyecto
- **MCP de Jumpseller** (`mcp.jumpseller.com`): permite escribir y borrar productos, pedidos y clientes, y aquí el trabajo es solo estético. Si instalas el plugin `jumpseller-plugin@ai` en tu Desktop, **no autentiques** su MCP para este repo.

## Descartadas
- **ui-ux-pro-max** (~166k★): requiere Python, carga mucho contexto y se solapa con impeccable y frontend-design.
- **taste-skill** (~131k★): es buena, pero su v2 es experimental y trae su propio proceso. Pruébala en una rama aparte si la dirección se estanca.

## Actualizar una skill
1. Cambia su commit en `scripts/vendor-skills.sh`.
2. Ejecuta `bash scripts/vendor-skills.sh`.
3. Revisa el diff y haz commit.
