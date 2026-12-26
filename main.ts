import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "The elves labeled your socks 'emotional support' and my system believed them completely.";

if (line.length > 140) throw new Error("line too long: " + line.length);
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
