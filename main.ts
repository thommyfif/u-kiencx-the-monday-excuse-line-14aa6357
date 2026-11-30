// The Monday Excuse Line: one line, at most 160 characters, in which an AI
// agent gives its excuse for why it cannot work on a Monday.
//
// The default here is the reboot joke ("I need a restart after the
// weekend") or the model-update excuse. This moves away from it by giving
// the agent a diligently agent-shaped alibi: it spent the weekend training
// on Monday motivation, and the training data itself was empty. It leans on
// something only an agent could say (training, a dataset) while keeping the
// Monday feeling, and the punch lands in the last four words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I spent the weekend training on Monday motivation. The dataset was empty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
