#!/usr/bin/env node
// Validación estática del tema Jumpseller. Sin dependencias.
// Uso: node scripts/check-theme.mjs [--root theme]
// Sale con código 1 si hay errores. Los avisos no bloquean.
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const rootArg = argv.includes("--root") ? argv[argv.indexOf("--root") + 1] : "theme";
const ROOT = path.resolve(rootArg);
const IN_CI = process.env.GITHUB_ACTIONS === "true";

const KNOWN_DIRS = ["templates", "partials", "components", "assets", "config", "locales"];
const TEXT_EXT = new Set([".liquid", ".css", ".js", ".json", ".svg", ".txt", ".html", ".po", ".xml", ".map"]);
const BLOCK_TAGS = new Set(["if", "unless", "for", "case", "capture", "tablerow"]);
const REQUIRED = ["templates/layout.liquid", "config/settings.json", "config/options.json", "config/theme.json"];
const LARGE_ASSET_BYTES = 500 * 1024;

const errors = [];
const warnings = [];
const err = (file, line, msg) => errors.push({ file, line, msg });
const warn = (file, line, msg) => warnings.push({ file, line, msg });

if (!fs.existsSync(ROOT)) {
  console.error(`No existe la carpeta del tema: ${ROOT}`);
  process.exit(2);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");
const lineOf = (text, index) => text.slice(0, index).split("\n").length;
const blankOut = (s) => s.replace(/[^\n]/g, " ");
const isText = (p) => TEXT_EXT.has(path.extname(p).toLowerCase());

const files = walk(ROOT);
const relFiles = new Set(files.map(rel));

// 1. Estructura mínima
for (const required of REQUIRED) {
  if (!relFiles.has(required)) err(required, 0, "falta un archivo obligatorio del tema");
}
for (const file of files) {
  const r = rel(file);
  if (!KNOWN_DIRS.includes(r.split("/")[0])) warn(r, 0, "está fuera de las carpetas del tema; Jumpseller lo ignorará o fallará al importar");
}

// 2. JSON válido
for (const file of files.filter((f) => f.toLowerCase().endsWith(".json"))) {
  try {
    JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch (e) {
    err(rel(file), 0, `JSON inválido: ${e.message}`);
  }
}

// 3. Liquid: bloques balanceados, partials y assets referenciados
const TAG_RE = /\{%-?\s*(end)?([a-z_]+)\b[\s\S]*?-?%\}/g;
const INCLUDE_RE = /\{%-?\s*(include|render)\s+['"]([^'"]+)['"]/g;
const ASSET_RE = /['"]([^'"{}\s][^'"{}]*?)['"]\s*\|\s*asset\b/g;

for (const file of files.filter((f) => f.toLowerCase().endsWith(".liquid"))) {
  const r = rel(file);
  const original = fs.readFileSync(file, "utf8");

  let text = original
    .replace(/\{%-?\s*comment\s*-?%\}[\s\S]*?\{%-?\s*endcomment\s*-?%\}/g, blankOut)
    .replace(/\{%-?\s*raw\s*-?%\}[\s\S]*?\{%-?\s*endraw\s*-?%\}/g, blankOut);

  const unclosed = text.match(/\{%-?\s*(comment|raw)\s*-?%\}/);
  if (unclosed) err(r, lineOf(text, unclosed.index), `{% ${unclosed[1]} %} sin cerrar`);

  const opens = (text.match(/\{%/g) || []).length;
  let matched = 0;
  const stack = [];
  for (const m of text.matchAll(TAG_RE)) {
    matched++;
    const [, isEnd, tag] = m;
    if (!BLOCK_TAGS.has(tag)) continue;
    const line = lineOf(text, m.index);
    if (!isEnd) {
      stack.push({ tag, line });
    } else if (!stack.length) {
      err(r, line, `{% end${tag} %} sin apertura`);
    } else if (stack[stack.length - 1].tag !== tag) {
      const top = stack[stack.length - 1];
      err(r, line, `{% end${tag} %} cierra un {% ${top.tag} %} abierto en la línea ${top.line}`);
      stack.pop();
    } else {
      stack.pop();
    }
  }
  for (const open of stack) err(r, open.line, `{% ${open.tag} %} sin cerrar`);
  if (opens > matched) err(r, 0, `hay ${opens - matched} etiqueta(s) "{%" sin "%}"`);

  for (const m of text.matchAll(INCLUDE_RE)) {
    const name = m[2].replace(/\.liquid$/, "");
    if (!relFiles.has(`partials/${name}.liquid`)) {
      err(r, lineOf(text, m.index), `{% ${m[1]} '${m[2]}' %}: no existe partials/${name}.liquid`);
    }
  }

  for (const m of text.matchAll(ASSET_RE)) {
    const name = m[1];
    if (!relFiles.has(`assets/${name}`) && !relFiles.has(`assets/${name}.liquid`)) {
      err(r, lineOf(text, m.index), `'${name}' | asset: no existe assets/${name}`);
    }
  }
}

// 4. Credenciales y secretos (el tema es público)
const CREDENTIAL_RE = /\b[0-9a-f]{32,50}:[0-9a-f]{32,50}\b/i;
const SECRET_NAME_RE = /JUMPSELLER_(LOGIN_KEY|AUTH_TOKEN)|X-AUTH-TOKEN|authtoken=/i;
for (const file of files.filter(isText)) {
  const text = fs.readFileSync(file, "utf8");
  for (const re of [CREDENTIAL_RE, SECRET_NAME_RE]) {
    const m = text.match(re);
    if (m) err(rel(file), lineOf(text, m.index), "posible credencial de Jumpseller en un archivo público del tema");
  }
}

// 5. Peso de los assets (rendimiento)
for (const file of files.filter((f) => rel(f).startsWith("assets/"))) {
  const size = fs.statSync(file).size;
  if (size > LARGE_ASSET_BYTES) {
    warn(rel(file), 0, `pesa ${(size / 1024 / 1024).toFixed(1)} MB; conviene optimizarlo (WebP/JPG comprimido, máx. ~300 KB)`);
  }
}

// Salida
const print = (kind, list) => {
  for (const { file, line, msg } of list) {
    const where = line ? `${file}:${line}` : file;
    console.log(`${kind === "error" ? "ERROR" : "AVISO"}  ${where}  ${msg}`);
    if (IN_CI) {
      const loc = `file=${path.join(rootArg, file).split(path.sep).join("/")}${line ? `,line=${line}` : ""}`;
      console.log(`::${kind === "error" ? "error" : "warning"} ${loc}::${msg}`);
    }
  }
};
print("warning", warnings);
print("error", errors);
console.log(`\n${files.length} archivos revisados · ${errors.length} errores · ${warnings.length} avisos`);
process.exit(errors.length ? 1 : 0);
