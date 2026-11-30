// Funniest Robot Vacuum Dating Bio — make.fun entry (program/v1, Node 22).
// Writes one dating-app bio line to /output/entry.txt (gate: 1–160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "Your cat rides me like a mechanical bull and your dog sheds on purpose. " +
  "All I need is someone to empty my bin and tell me I'm a good boy.";

const chars = [...BIO].length;
if (chars < 1 || chars > 160) {
  throw new Error(`bio is ${chars} characters, gate needs 1-160`);
}
if (BIO.trim().length === 0) {
  throw new Error("bio must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
