import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, told flat: the revocation worked, the cache did not care.
const story =
  "After we fired the admin and revoked every session, the cache kept logging him in at midnight, each time with permissions he never had while employed.";

function guard(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("story is only whitespace");
  if (trimmed.length > 200) throw new Error(`story too long: ${trimmed.length}`);
  if (!trimmed.endsWith(".")) throw new Error("story must end with a full stop");
  const innerStops = trimmed.slice(0, -1).match(/[.!?]/g);
  if (innerStops) throw new Error("story must stay a single sentence");
}

guard(story);
const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, story + "\n", "utf8");

const readBack = readFileSync(target, "utf8").trim();
if (readBack !== story) throw new Error("read-back does not match the story");
console.log(`entry ok: ${readBack.length} characters, one sentence`);
