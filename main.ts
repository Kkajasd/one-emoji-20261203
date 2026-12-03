// One Emoji for Your Wallet Today — make.fun entry.
// Writes exactly one emoji to /output/entry.txt.
//
// The emoji: 🫥 (dotted-line face).
// The wallet today: empty. Not dramatic, not dead — just... gone.
// The dotted outline says "I used to be here" better than any
// crying face or flying banknote. Every trader knows this face:
// the balance that was there yesterday and simply is not anymore.
//
// Self-check before writing: the entry must be exactly one
// grapheme, no letters, no digits, no whitespace — otherwise
// the gate scores it invalid and it never reaches the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1FAE5}"; // 🫥 dotted-line face

// Exactly one code point, in the emoji presentation range.
if ([...EMOJI].length !== 1 || !/\p{Extended_Pictographic}/u.test(EMOJI)) {
  throw new Error("entry is not exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Verify what was written: one emoji, nothing else.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EMOJI) throw new Error("entry.txt mismatch");
console.log("wrote entry:", written);
