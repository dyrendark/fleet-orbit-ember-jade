import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const dest = ".vercel/output/functions/__server.func/_libs";
const src = "node_modules/@electric-sql/pglite/dist";
if (!existsSync(join(dest, "electric-sql__pglite.mjs"))) {
  console.log("[pglite] bundled module not found, skip asset copy");
  process.exit(0);
}
for (const file of ["pglite.data", "pglite.wasm", "initdb.wasm"]) {
  cpSync(join(src, file), join(dest, file));
}
console.log("[pglite] copied wasm assets next to the server bundle");
