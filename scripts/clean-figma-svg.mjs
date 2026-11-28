// Figma's SVG export of a nested node also contains the page background
// and parent frames. This script keeps only the group with the given id
// (paths are unchanged) and wraps it in a clean <svg> with the same size.
// Usage: node scripts/clean-figma-svg.mjs <in.svg> <out.svg> <groupId>
import { readFileSync, writeFileSync } from "node:fs";

const [input, output, id] = process.argv.slice(2);
const svg = readFileSync(input, "utf8");
const open = svg.match(/<svg[^>]*>/)[0];
const start = svg.indexOf(`<g id="${id}"`);
if (start < 0) throw new Error(`Group "${id}" not found`);

let depth = 0;
let i = start;
const tag = /<(\/?)g\b[^>]*?(\/?)>/g;
tag.lastIndex = start;
let m;
while ((m = tag.exec(svg))) {
  if (m[1]) depth--;
  else if (!m[2]) depth++;
  if (depth === 0) {
    i = tag.lastIndex;
    break;
  }
}
const group = svg.slice(start, i);
const defs = svg.match(/<defs>[\s\S]*<\/defs>/)?.[0] ?? "";
// Keep only defs that the group uses.
const used = [...group.matchAll(/url\(#([^)]+)\)/g)].map((x) => x[1]);
const keptDefs = used.length ? defs : "";
writeFileSync(output, `${open}\n${group}\n${keptDefs}\n</svg>\n`);
console.log(`${output}: ${(group.length / 1024).toFixed(1)} KB, defs used: ${used.length}`);
