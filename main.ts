import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Santa's excuse for the wrong gift, in one short line.
// Craft note: blaming the label, not the elves, lets Santa sound both innocent and automated.
const title = "Santa's Wrong-Gift Excuse";
const charLimit = 140;
const expectedChars = 88;
const line = "The elves labeled your socks 'emotional support' and my system believed them completely.";

if (line.length > 140) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
if (line.length !== expectedChars) throw new Error(title + ": unexpected char count " + line.length);
if (!line.includes("emotional support")) throw new Error(title + ": excuse must keep the label");
if (line.length > charLimit) throw new Error(title + ": over the " + charLimit + "-char limit");
