// Erzeugt für jedes Projekt verkleinerte Vorschaubilder und eine Bildliste.
//
// Aufruf:  npm run images
//
// Erwartet: public/images/<projekt>/webp/*.webp   (große Web-Versionen)
// Erzeugt:  public/images/<projekt>/sm/*.webp     (1200 px breit, für Raster & Vorschau)
//           src/data/images.json                  (Dateinamen + Breite/Höhe je Projekt)
//
// Benötigt ffmpeg/ffprobe im PATH. Bereits vorhandene Vorschaubilder werden übersprungen.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const IMAGES = join(ROOT, "public", "images");
const OUT_JSON = join(ROOT, "src", "data", "images.json");
const SMALL_WIDTH = 1200;

const natural = new Intl.Collator("de", { numeric: true, sensitivity: "base" });

function probe(file) {
  const out = execFileSync("ffprobe", [
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=width,height",
    "-of", "csv=p=0:s=x",
    file,
  ]).toString().trim();
  const [w, h] = out.split("x").map(Number);
  return { w, h };
}

function makeSmall(src, dest, width) {
  if (existsSync(dest)) return false;
  execFileSync("ffmpeg", [
    "-v", "error", "-y",
    "-i", src,
    "-vf", `scale='min(${SMALL_WIDTH},iw)':-2`,
    "-quality", "78",
    dest,
  ]);
  return width > SMALL_WIDTH;
}

const manifest = {};
let created = 0;

for (const project of readdirSync(IMAGES).sort(natural.compare)) {
  const dir = join(IMAGES, project);
  const webpDir = join(dir, "webp");
  if (!statSync(dir).isDirectory() || !existsSync(webpDir)) continue;

  const smDir = join(dir, "sm");
  mkdirSync(smDir, { recursive: true });

  const files = readdirSync(webpDir)
    .filter((f) => f.toLowerCase().endsWith(".webp"))
    .sort(natural.compare);

  manifest[project] = files.map((file) => {
    const src = join(webpDir, file);
    const { w, h } = probe(src);
    if (makeSmall(src, join(smDir, file), w)) created++;
    return { file, w, h };
  });

  console.log(`${project}: ${files.length} Bilder`);
}

writeFileSync(OUT_JSON, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${created} neue Vorschaubilder erzeugt, Liste geschrieben: src/data/images.json`);
