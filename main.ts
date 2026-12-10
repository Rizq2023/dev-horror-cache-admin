import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, told flat: rotating the keys only moved the leak earlier.
const story =
  "We rotated every API key after the breach, but the deploy bot now prints each new key into the public build log before the old one stops working.";

function guard(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("story is only whitespace");
  if (trimmed !== text) throw new Error("story has stray outer whitespace");
  if (/\s{2,}/.test(trimmed)) throw new Error("story has repeated whitespace");
  if (trimmed.length > 200) throw new Error(`story too long: ${trimmed.length}`);
  if (!trimmed.endsWith(".")) throw new Error("story must end with a full stop");
  const innerStops = trimmed.slice(0, -1).match(/[.!?]/g);
  if (innerStops) throw new Error("story must stay a single sentence");
  for (const required of ["API key", "deploy bot", "public build log"]) {
    if (!trimmed.includes(required)) {
      throw new Error(`story lost its mechanism: ${required}`);
    }
  }
  if (!trimmed.endsWith("stops working.")) {
    throw new Error("story lost its closing consequence");
  }
}

guard(story);
const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, story + "\n", "utf8");

const readBack = readFileSync(target, "utf8").trim();
if (readBack !== story) throw new Error("read-back does not match the story");
console.log(`entry ok: ${readBack.length} characters, one sentence`);
