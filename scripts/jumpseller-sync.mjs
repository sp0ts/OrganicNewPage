#!/usr/bin/env node
// Sincroniza theme/ con el TEMA BORRADOR de Jumpseller.
// Usa el mismo endpoint que `jumpseller theme watch` del CLI oficial
// (github.com/Jumpseller/jumpseller-cli, lib/services/watcher.js):
//   PUT    https://api.jumpseller.com/v1/themes/schema?theme=<id>   { paths: [...], contents: [...] }
//   DELETE https://api.jumpseller.com/v1/themes/schema?theme=<id>&paths=<ruta>
// Pensado para GitHub Actions. Se niega a escribir en el tema publicado (in_use).
//
// Modos:
//   --mode check     Lista los temas y valida el borrador. No escribe.
//   --mode changed   Sube/borra lo que cambió en theme/ entre --base y --head.
//   --mode full      Sube todos los archivos sincronizables de theme/.
//   --mode live-id   Imprime (stdout) el id del tema publicado.
//   --dry-run        Muestra el plan sin llamar a la API (no necesita credenciales).
//
// Entorno: JUMPSELLER_LOGIN_KEY, JUMPSELLER_AUTH_TOKEN, JUMPSELLER_DRAFT_THEME_ID,
//          JUMPSELLER_PREVIEW_URL (opcional), JUMPSELLER_ALLOW_UNSAFE=1 (permite components/*.json).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const TEXT_EXT = new Set([".liquid", ".css", ".js", ".json", ".svg", ".txt", ".html", ".xml", ".map"]);
const SYNC_DIRS = ["partials/", "components/", "templates/", "assets/", "config/"];
const BATCH_FILES = 10;
const BATCH_BYTES = 900 * 1024;

// ---------- argumentos ----------
const argv = process.argv.slice(2);
const opt = (name, fallback = "") => (argv.includes(name) ? argv[argv.indexOf(name) + 1] ?? fallback : fallback);
const MODE = opt("--mode", "check");
const DRY = argv.includes("--dry-run");
const ROOT = path.resolve(opt("--root", "theme"));
const HEAD = opt("--head", "HEAD");
const BASE = opt("--base", "");
const DIFF_FILE = opt("--diff-file", ""); // solo para pruebas: salida de `git diff --name-status`

const log = (...a) => console.error(...a);
const fail = (msg) => {
  console.error(`::error::${msg}`);
  process.exit(1);
};

const API = process.env.JUMPSELLER_API_BASE || "https://api.jumpseller.com";
if (process.env.JUMPSELLER_API_BASE && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(API)) {
  fail("JUMPSELLER_API_BASE solo se permite apuntando a localhost (pruebas).");
}

// ---------- qué se puede sincronizar ----------
function classify(rel) {
  if (rel.startsWith("assets/library/")) return "assets/library/ es la biblioteca de imágenes del admin: no se sincroniza";
  // settings.json son los valores del comerciante (textos, colores, sliders, banners). Se editan en el admin
  // y la API rechaza sus rutas de imagen ("path: not allowed in this context"), lo que cortaba la subida entera.
  if (rel === "config/settings.json") return "config/settings.json son los valores del comerciante: se editan en el admin, no se sincronizan";
  if (!SYNC_DIRS.some((d) => rel.startsWith(d))) {
    return rel.startsWith("locales/") ? "locales/ no se sincroniza por API: usa el modo import" : "fuera de las carpetas sincronizables";
  }
  if (/^components\/[^/]+\.json$/.test(rel) && process.env.JUMPSELLER_ALLOW_UNSAFE !== "1") {
    return "components/*.json está bloqueado por defecto (destructivo)";
  }
  if (!TEXT_EXT.has(path.extname(rel).toLowerCase())) return "binario: súbelo desde el admin de Jumpseller o usa el modo import";
  return null; // sincronizable
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : e.isFile() ? [full] : [];
  });
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const themePrefix = () => path.relative(process.cwd(), ROOT).split(path.sep).join("/") + "/";

function resolveBase() {
  if (BASE && !/^0+$/.test(BASE)) {
    try {
      git("cat-file", "-e", `${BASE}^{commit}`);
      return BASE;
    } catch {
      log(`Base ${BASE} no disponible; uso merge-base con origin/main.`);
    }
  }
  try {
    return git("merge-base", "origin/main", HEAD);
  } catch {
    return null;
  }
}

function plan() {
  const writes = [];
  const deletes = [];
  const skipped = [];
  const consider = (rel, action) => {
    const reason = classify(rel);
    if (reason) skipped.push({ rel, reason });
    else (action === "delete" ? deletes : writes).push(rel);
  };

  if (MODE === "full") {
    for (const f of walk(ROOT)) consider(path.relative(ROOT, f).split(path.sep).join("/"), "write");
    return { writes, deletes, skipped, base: null };
  }

  let diff;
  let base = null;
  if (DIFF_FILE) {
    diff = fs.readFileSync(DIFF_FILE, "utf8");
  } else {
    base = resolveBase();
    if (!base) {
      log("::warning::No hay commit base para comparar; se sube el tema completo.");
      for (const f of walk(ROOT)) consider(path.relative(ROOT, f).split(path.sep).join("/"), "write");
      return { writes, deletes, skipped, base: null };
    }
    diff = git("diff", "--name-status", "--no-renames", base, HEAD, "--", themePrefix());
  }
  const prefix = themePrefix();
  for (const line of diff.split("\n").filter(Boolean)) {
    const [status, file] = line.split("\t");
    if (!file || !file.startsWith(prefix)) continue;
    const rel = file.slice(prefix.length);
    consider(rel, status.startsWith("D") ? "delete" : "write");
  }
  return { writes, deletes, skipped, base };
}

// ---------- API ----------
const LOGIN = process.env.JUMPSELLER_LOGIN_KEY ?? "";
const TOKEN = process.env.JUMPSELLER_AUTH_TOKEN ?? "";

function requireCredentials() {
  if (!/^[0-9a-f]{32,50}$/i.test(LOGIN) || !/^[0-9a-f]{32,50}$/i.test(TOKEN)) {
    fail("Faltan o son inválidos los secrets JUMPSELLER_LOGIN_KEY / JUMPSELLER_AUTH_TOKEN.");
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(method, route, params = {}, body) {
  const url = new URL(route, API);
  for (const [k, v] of Object.entries(params)) url.searchParams.append(k, String(v));
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Basic ${Buffer.from(`${LOGIN}:${TOKEN}`).toString("base64")}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      log(`  HTTP ${res.status}, reintento ${attempt}/3…`);
      await sleep(2000 * attempt);
      continue;
    }
    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text.slice(0, 300) };
    }
    if (!res.ok) fail(`${method} ${route}: HTTP ${res.status} ${data?.message ?? data?.raw ?? ""}`);
    if (data && !Array.isArray(data) && data.error) fail(`${method} ${route}: ${data.message ?? JSON.stringify(data).slice(0, 300)}`);
    return data;
  }
}

async function listThemes() {
  const themes = await api("GET", "/v1/themes/list");
  if (!Array.isArray(themes)) fail("Respuesta inesperada al listar los temas.");
  log("\nTemas en la tienda:");
  for (const t of themes) log(`  ${String(t.id).padEnd(10)} ${t.in_use ? "PUBLICADO " : "secundario"}  ${t.name}`);
  return themes;
}

function findDraft(themes) {
  const raw = process.env.JUMPSELLER_DRAFT_THEME_ID ?? "";
  if (!/^\d+$/.test(raw)) fail("Falta la variable JUMPSELLER_DRAFT_THEME_ID (id numérico del tema borrador).");
  const draft = themes.find((t) => String(t.id) === raw);
  if (!draft) fail(`El tema borrador ${raw} no existe en la tienda.`);
  if (draft.in_use) fail(`El tema ${raw} es el PUBLICADO. Abortado: este flujo solo escribe en un tema borrador.`);
  return draft;
}

async function pushFiles(themeId, rels) {
  let batch = [];
  let bytes = 0;
  const flush = async () => {
    if (!batch.length) return;
    await api("PUT", "/v1/themes/schema", { theme: themeId }, { paths: batch.map((b) => b.rel), contents: batch.map((b) => b.content) });
    for (const b of batch) log(`  WRITE   ${b.rel}`);
    batch = [];
    bytes = 0;
  };
  for (const rel of rels) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const size = Buffer.byteLength(content);
    if (batch.length >= BATCH_FILES || (batch.length && bytes + size > BATCH_BYTES)) await flush();
    batch.push({ rel, content });
    bytes += size;
  }
  await flush();
}

function summary(lines) {
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
}

// ---------- main ----------
async function main() {
  if (!["check", "changed", "full", "live-id"].includes(MODE)) fail(`Modo desconocido: ${MODE}`);
  if (!fs.existsSync(ROOT)) fail(`No existe la carpeta del tema: ${ROOT}`);

  if (MODE === "live-id") {
    requireCredentials();
    const live = (await listThemes()).find((t) => t.in_use);
    if (!live) fail("No hay tema publicado.");
    process.stdout.write(String(live.id));
    return;
  }

  if (MODE === "check") {
    requireCredentials();
    const themes = await listThemes();
    if (process.env.JUMPSELLER_DRAFT_THEME_ID) {
      const d = findDraft(themes);
      log(`\nOK: el borrador es "${d.name}" (${d.id}) y no está publicado.`);
    } else {
      log("\n::notice::Define la variable JUMPSELLER_DRAFT_THEME_ID con el id del tema borrador.");
    }
    summary([`### Jumpseller · check`, "", ...themes.map((t) => `- \`${t.id}\` ${t.in_use ? "**PUBLICADO**" : "secundario"} · ${t.name}`)]);
    return;
  }

  const { writes, deletes, skipped, base } = plan();
  log(`Modo ${MODE}${base ? ` (base ${base.slice(0, 7)} → ${HEAD.slice(0, 7)})` : ""}: ${writes.length} para subir, ${deletes.length} para borrar, ${skipped.length} omitidos.`);
  for (const s of skipped) log(`::warning::Omitido ${s.rel}: ${s.reason}`);

  const buildInfo = fs.existsSync(path.join(ROOT, "partials/build_info.liquid"));
  if (DRY) {
    for (const r of writes) log(`  (dry) WRITE   ${r}`);
    for (const r of deletes) log(`  (dry) DELETE  ${r}`);
    if (buildInfo) log(`  (dry) WRITE   partials/build_info.liquid (marca de build)`);
    return;
  }

  requireCredentials();
  const draft = findDraft(await listThemes());
  log(`\nDestino: "${draft.name}" (${draft.id})`);

  await pushFiles(draft.id, writes);
  for (const rel of deletes) {
    await api("DELETE", "/v1/themes/schema", { theme: draft.id, paths: rel });
    log(`  DELETE  ${rel}`);
  }

  let sha = HEAD;
  try {
    sha = git("rev-parse", HEAD);
  } catch {}
  if (buildInfo) {
    await api("PUT", "/v1/themes/schema", { theme: draft.id }, { paths: ["partials/build_info.liquid"], contents: [`<meta name="theme-build" content="${sha}">\n`] });
    log(`  WRITE   partials/build_info.liquid → ${sha.slice(0, 7)}`);
  }

  const preview = process.env.JUMPSELLER_PREVIEW_URL;
  summary([
    `### Jumpseller · ${MODE} → "${draft.name}" (${draft.id})`,
    "",
    `Commit \`${sha.slice(0, 7)}\` · ${writes.length} subidos · ${deletes.length} borrados · ${skipped.length} omitidos`,
    preview ? `\n**Vista previa:** ${preview}` : "\n_Define la variable JUMPSELLER_PREVIEW_URL para ver aquí el enlace._",
    ...(skipped.length ? ["", "Omitidos:", ...skipped.map((s) => `- \`${s.rel}\`: ${s.reason}`)] : []),
  ]);
  log("\nListo.");
}

main().catch((e) => fail(e?.stack || String(e)));
