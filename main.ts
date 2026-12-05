import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(dirname(fileURLToPath(import.meta.url)), "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found at ${src}`);
}
const size = statSync(src).size;
if (size > MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);

if (!existsSync(dest)) {
  throw new Error(`copy failed: ${dest} does not exist`);
}
const written = statSync(dest).size;
if (written !== size) {
  throw new Error(`copy size mismatch: wrote ${written} bytes, expected ${size}`);
}
console.log(`Wrote entry.png (${written} bytes)`);
