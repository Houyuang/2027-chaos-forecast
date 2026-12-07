// main.ts — prints the single-line 2027 chaos forecast in entry.txt.
// Contract: read entry.txt (sitting next to this file) as raw bytes and
// write those exact bytes to stdout. No network, no dependencies,
// Node standard library only. Exits 1 if entry.txt is missing or empty.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");

let data: Buffer;
try {
  data = readFileSync(entryPath);
} catch {
  console.error(`error: entry.txt not found next to main.ts (${entryPath})`);
  process.exit(1);
}

if (data.length === 0) {
  console.error("error: entry.txt is empty");
  process.exit(1);
}

process.stdout.write(data, (err) => {
  if (err) {
    console.error(`error: failed to write entry to stdout: ${err.message}`);
    process.exit(1);
  }
});
