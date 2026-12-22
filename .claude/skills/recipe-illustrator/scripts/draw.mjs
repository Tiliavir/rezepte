#!/usr/bin/env node
// Zeichnet die Illustration eines Rezepts: node draw.mjs <slug> [...]  |  --all
// Ergebnis: content/recipes/<slug>/illustration.jpg (1600 × 1200)
// Braucht Google Chrome (Pfad per Umgebungsvariable CHROME, Standard: google-chrome) und ImageMagick (convert).
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import first from "./dishes/erste-auswahl.mjs";
import mains from "./dishes/hauptgerichte-beilagen.mjs";
import cakes from "./dishes/kuchen-desserts.mjs";
import bowls from "./dishes/suppen-salate-vorrat.mjs";
import { at, blob, defs, L, seed } from "./lib.mjs";

const groups = [first, bowls, cakes, mains];
const dishes = Object.assign({}, ...groups);
if (Object.keys(dishes).length !== groups.reduce((n, g) => n + Object.keys(g).length, 0)) {
  throw new Error("Ein Rezept ist in mehreren Dateien unter dishes/ definiert.");
}

const recipes = resolve(fileURLToPath(import.meta.url), "../../../../../content/recipes");
const washes = { S: "#dfe8dc", H: "#f8dfe6", W: "#f3ead8", V: "#e0e8ec" };

function svg(slug) {
  const [wash, dish, { k = 1.2, x = 800, y = 600, side = 0, items = [] } = {}] = dishes[slug];
  if (!washes[wash]) throw new Error(`${slug}: unbekannte Hintergrundfarbe "${wash}" (erlaubt: S, H, W, V)`);
  // Startwert aus dem Slug: dasselbe Rezept ergibt immer dasselbe Bild
  seed([...slug].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7));
  const background = `<path d="${blob(690, 540, 0.05, 14, 800, 600)}" fill="${washes[wash]}"/>`;
  const table = side ? L("M60 1122Q800 1112 1540 1124", "#3a2028", 5, 0.9) : "";
  const extras = items.map(([draw, ix, iy, rot, scale]) => at(ix, iy, rot, scale, draw(), "m")).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" width="1600" height="1200">${defs()}
<rect width="1600" height="1200" fill="#fbf7ee"/>${background}<rect width="1600" height="1200" filter="url(#paper)" opacity=".3"/>
${table}${extras}<g transform="translate(${x} ${y}) scale(${k})">${dish()}</g></svg>`;
}

function render(slug, tmp) {
  if (!dishes[slug]) throw new Error(`${slug}: kein Eintrag unter scripts/dishes/`);
  const target = join(recipes, slug);
  if (!existsSync(target)) throw new Error(`${slug}: Ordner ${target} fehlt`);
  const page = join(tmp, `${slug}.html`);
  const png = join(tmp, `${slug}.png`);
  writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>body{margin:0}</style>${svg(slug)}`);
  execFileSync(
    process.env.CHROME ?? "google-chrome",
    [
      "--headless",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1600,1200",
      `--screenshot=${png}`,
      pathToFileURL(page).href,
    ],
    { stdio: "pipe" },
  );
  if (!existsSync(png)) throw new Error(`${slug}: Chrome hat kein Bild geschrieben`);
  const jpg = join(target, "illustration.jpg");
  execFileSync("convert", [png, "-strip", "-quality", "84", jpg]);
  console.log(`${slug}: ${jpg} (${Math.round(statSync(jpg).size / 1024)} KB)`);
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Aufruf: node draw.mjs <slug> [...]  |  --all");
  process.exit(1);
}
const tmp = mkdtempSync(join(tmpdir(), "rezept-bild-"));
try {
  for (const slug of args[0] === "--all" ? Object.keys(dishes) : args) render(slug, tmp);
} finally {
  rmSync(tmp, { recursive: true });
}
