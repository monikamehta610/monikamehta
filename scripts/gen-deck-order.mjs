// Generates public/slides/deck-order.json from src/data/courses.ts so the
// slide decks can show "previous / next topic" links. Runs before every build
// (see "prebuild" in package.json), so the order always matches the course data.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "src/data/courses.ts"), "utf8");

// Split the file into course blocks by their slug line, then collect htmlFile
// entries in source order inside each block.
const order = {};
const courseRe = /slug:\s*"([^"]+)"/g;
const starts = [];
let m;
while ((m = courseRe.exec(src))) starts.push({ slug: m[1], index: m.index });
// Only top-level course slugs (the course objects), which appear before their slides.
const courses = starts.filter((s) => s.slug === "ess" || s.slug === "biology");
for (let i = 0; i < courses.length; i++) {
  const from = courses[i].index;
  const to = i + 1 < courses.length ? courses[i + 1].index : src.length;
  const block = src.slice(from, to);
  const files = [...block.matchAll(/htmlFile:\s*"([^"]+)"/g)].map((x) => x[1]);
  order[courses[i].slug] = files;
}

writeFileSync(join(root, "public/slides/deck-order.json"), JSON.stringify(order, null, 2) + "\n");
const counts = Object.entries(order).map(([k, v]) => `${k}: ${v.length}`).join(", ");
console.log(`deck-order.json written (${counts})`);
