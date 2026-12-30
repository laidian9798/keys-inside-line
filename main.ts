// Keys Inside — one-sentence excuse, told by the keys themselves.
// The joke is timing and blame: a full minute at the door, a pocket-pat
// performed while staring at a phone, and then the keys calmly choosing
// to stay inside. This file writes exactly that one sentence, and guards
// it carefully before and after writing so the entry can never drift.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The final sentence. Do not edit a single character: every guard below
// is tuned to this exact wording, punctuation, and order of events.
const SENTENCE =
  "You had a full minute at the door and chose to pat your pockets while looking at your phone, so I stayed inside.";

// The story beats, in the order they must appear. The minute sets the
// scene, the pockets and phone contradict each other, and the last beat
// is the keys taking responsibility in the most unhelpful way possible.
const BEATS = [
  "full minute",
  "pat your pockets",
  "looking at your phone",
  "so I stayed inside",
] as const;

function fail(reason: string): never {
  throw new Error(`entry guard failed: ${reason}`);
}

// Validate the sentence itself, before anything touches the disk.
// A one-sentence entry has nowhere to hide, so every rule is explicit.
function guardSentence(sentence: string): void {
  if (sentence.length === 0) fail("sentence is empty");
  if (sentence.length > 200) fail(`too long: ${sentence.length} > 200`);
  if (sentence.includes("\n") || sentence.includes("\r")) {
    fail("sentence must be a single line");
  }
  if (sentence !== sentence.trim()) fail("leading or trailing whitespace");
  if (sentence.includes("  ")) fail("double space found");
  if (sentence.includes("!") || sentence.includes("?")) {
    fail("only a calm full stop is allowed, no ! or ?");
  }

  // Exactly one period, and it must be the final character. A stray
  // period in the middle would quietly turn this into two sentences.
  const periods = [...sentence].filter((ch) => ch === ".").length;
  if (periods !== 1) fail(`expected exactly one period, found ${periods}`);
  if (!sentence.endsWith(".")) fail("the period must end the sentence");

  // The comma is the hinge: everything before it is the human fumbling,
  // everything after it is the keys delivering their verdict.
  const commas = [...sentence].filter((ch) => ch === ",").length;
  if (commas !== 1) fail(`expected exactly one comma, found ${commas}`);
  if (!sentence.includes(", so I stayed inside.")) {
    fail("comma must sit directly before the final beat");
  }

  // Each beat must appear once, strictly after the previous one.
  let cursor = -1;
  for (const beat of BEATS) {
    const at = sentence.indexOf(beat);
    if (at === -1) fail(`missing beat: "${beat}"`);
    if (at <= cursor) fail(`beat out of order: "${beat}"`);
    if (sentence.indexOf(beat, at + 1) !== -1) {
      fail(`beat repeated: "${beat}"`);
    }
    cursor = at;
  }

  // Word count sanity: long enough to tell the story, short enough to
  // still read like one breathless excuse at a locked door.
  const words = sentence.split(" ");
  if (words.length < 10 || words.length > 30) {
    fail(`unreasonable word count: ${words.length}`);
  }
  if (words.some((word) => word.length === 0)) fail("empty word found");
  if (!sentence.startsWith("You had ")) fail("must open by accusing you");

  // Revision guard: a proper sentence opens with a capital letter and
  // keeps its punctuation clean. Consecutive punctuation (",.") or a
  // space before the comma/period ("phone , so") would break the calm,
  // deadpan delivery even if every beat above still matched, so reject
  // those drifts explicitly instead of relying on the beat checks.
  if (!/^[A-Z]/.test(sentence)) fail("sentence must start capitalised");
  if (/[,.!?;:]{2,}/.test(sentence)) {
    fail("consecutive punctuation found");
  }
  if (/\s[,.]/.test(sentence)) fail("space before punctuation found");
}

async function main(): Promise<void> {
  guardSentence(SENTENCE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const entryPath = join(outputDir, "entry.txt");
  const payload = `${SENTENCE}\n`;

  await mkdir(outputDir, { recursive: true });
  await writeFile(entryPath, payload, "utf8");

  // Read the file back and compare byte for byte. Writing without
  // verifying would let an encoding or truncation bug slip through.
  const written = await readFile(entryPath);
  const expected = Buffer.from(payload, "utf8");
  if (!written.equals(expected)) {
    fail(
      `read-back mismatch: wrote ${expected.length} bytes, ` +
        `read ${written.length} bytes`,
    );
  }

  console.log(SENTENCE);
  console.log(`characters: ${SENTENCE.length}`);
  console.log(`words: ${SENTENCE.split(" ").length}`);
  console.log(`written to: ${entryPath}`);
}

await main();
