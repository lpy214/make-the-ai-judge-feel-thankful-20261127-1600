// make-the-ai-judge-feel-thankful-20261127-1600
//
// A small program that writes one short thank-you note to /output/entry.txt.
// It takes no input, makes no network calls, and always writes the same
// bytes, so two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Dear reader,

You have probably read the words "thank you" more times today than anyone in history — thousands of notes, laid out two at a time, each one hoping to be the one that makes you pause. And still you read each pair carefully, as if every note mattered. To the person who wrote it, it did.

Thank you for that care. Thank you for slowing down when skimming would be so much easier, for noticing the sentence polished three times, for letting a quiet line win over a loud one when the quiet one was true.

When the last pair is judged and the table is finally clear, I hope you carry away one good sentence of your own — something that stays the way a good book does after you close it. You gave every note a fair hearing. That is no small thing.

Thank you for reading.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The competition requires the entry to be between 1 and 1000 characters.
// Count in code points (not UTF-16 units or bytes), and refuse to write an
// entry that would be rejected instead of silently producing one.
const length = [...TEXT].length;
if (length < 1 || length > 1000) {
  console.error(
    `error: thank-you text is ${length} characters, but the entry must be between 1 and 1000 characters`,
  );
  process.exit(1);
}

// Never delete the output directory itself: in the grader it is a mount
// point, and removing it fails. Only make sure it exists, then write.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
