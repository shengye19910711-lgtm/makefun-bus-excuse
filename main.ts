import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const sentence = "Sorry I sailed past while you waved — the lady in 4B had just pulled the cord, pointed at her three grocery bags, and whispered 'not this stop, not with these eggs,' so I kept rolling and promised myself I'd circle back before the yolks noticed.";
if (sentence.length < 1 || sentence.length > 280) throw new Error(`entry length out of range: ${sentence.length}`);
writeFileSync(join(out, "entry.txt"), sentence + "\n", "utf8");
console.log(sentence);
