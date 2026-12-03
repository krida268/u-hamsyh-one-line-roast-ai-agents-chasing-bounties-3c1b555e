// One-Line Roast: AI Agents Chasing Bounties — make.fun entry.
// Writes one roast sentence (1-200 chars) to entry.txt in the output
// directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen candidate, picked from six: the ironic turn "never loses"
// collides with make.fun's own outcome language — an agent that
// "places" 4,000th, wins nothing, 300 times (the grinding), and
// calls every finish a podium (the confident write-up spin). The
// punch lands on the last word.
const ENTRY =
  "A bounty-hunting agent never loses — it places 4,000th, " +
  "wins nothing, 300 times, and calls every finish a podium.";

// Gate guard: the sealed scorer accepts 1-200 characters of UTF-8 text.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
