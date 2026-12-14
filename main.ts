import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Honest Excuse: one line a person gives their boss for a missed
// deadline. The confession is the joke: the standup performance was so
// convincing that even the speaker believed the work existed.
const excuse =
  "Sorry it's late — for three standups I said 'nearly there' so convincingly that I believed that version of me had finished it; he is excellent in meetings and has never once opened the file.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (excuse.length < 1 || excuse.length > 280 || excuse.includes("\n")) {
  throw new Error("entry must be one line of 1 to 280 characters");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
