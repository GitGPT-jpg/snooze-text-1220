import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENER =
  "5th snooze: last night's 'gym at dawn' you is furious, your blanket has custody, ";

const PUNCH = "the cold floor awaits, and your 9am meeting texted 'lol.'";

const entry = OPENER + PUNCH;

function validate(text: string): void {
  if (text.length > 139) {
    throw new Error(`entry too long: ${text.length} > 139 chars`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text || text.length === 0) {
    throw new Error("entry must be non-empty with no surrounding whitespace");
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
