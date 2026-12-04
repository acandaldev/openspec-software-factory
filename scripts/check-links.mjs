// Comprueba que todos los enlaces internos y anclas (#id) de dist/ resuelven.
// Cero dependencias. Falla con exit 1 si algún fichero o ancla falta.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(ROOT, "..", "dist");

function walkHtml(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      walkHtml(full, acc);
    } else if (entry.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

if (!existsSync(DIST)) {
  console.error("No existe dist/. Ejecuta `node build.mjs` antes.");
  process.exit(1);
}

const files = walkHtml(DIST);
const idsByFile = new Map();
const htmlByFile = new Map();

for (const file of files) {
  const html = readFileSync(file, "utf8");
  htmlByFile.set(file, html);
  const ids = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    ids.add(m[1]);
  }
  idsByFile.set(file, ids);
}

const errors = [];
let checked = 0;

for (const file of files) {
  const relFromDist = path.relative(DIST, file).replace(/\\/g, "/");
  const html = htmlByFile.get(file);
  for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].trim();
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("data:")
    ) {
      continue;
    }
    checked += 1;
    const [targetPath, hash] = raw.split("#");
    let resolved = targetPath ? path.resolve(path.dirname(file), targetPath) : file;
    if (existsSync(resolved) && statSync(resolved).isDirectory()) {
      resolved = path.join(resolved, "index.html");
    }
    if (!existsSync(resolved)) {
      errors.push(`${relFromDist}: destino inexistente "${raw}"`);
      continue;
    }
    if (hash) {
      const targetIds = idsByFile.get(resolved);
      if (targetIds && !targetIds.has(hash)) {
        errors.push(`${relFromDist}: ancla "#${hash}" no existe en "${path.relative(DIST, resolved).replace(/\\/g, "/")}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`${errors.length} enlace(s) o ancla(s) rotos en dist/:`);
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}

console.log(`Enlaces OK: ${files.length} HTML, ${checked} referencias internas comprobadas, 0 rotas.`);
