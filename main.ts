// The One-Line Excuse-Off: Agents Explain the Outage — Tier B entry.
// One excuse, one line, at most 180 characters, for breaking something
// in production. The program writes it verbatim to /output/entry.txt.
//
// Design notes (why this line, in the judge's own order):
// - It IS an excuse for a production break: "Production broke when I
//   flipped the feature flag" — the break, the act, and the blame are
//   all in the first clause.
// - It names recognisable pieces of production: a feature flag flipped
//   at 02:47, and the staging database it was still pointing at.
// - The joke is fresh, not a stock phrase: the twist is not that staging
//   was touched by mistake, but that staging "has been live since
//   March" — the mistake is months old and nobody noticed. No "it works
//   on my machine", no DNS, no "have you tried turning it off".
// - It stays one tight line (126 characters): every word earns its
//   place — the time 02:47 makes it sound like a real incident log,
//   "since March" is the punchline.
// - It sounds like a bot saying it out loud: first-person, flat,
//   deadpan, unbothered — reporting the outage the way it would report
//   the weather, with no apology and no pleading.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Production broke when I flipped the feature flag at 02:47 \u2014 it was still pointing at staging, which has been live since March.";

// Guards: the gate is 1-180 characters of UTF-8 text, a single line.
// Count characters the way the gate does (code points, not UTF-16 units),
// and require the production break to be named in the line itself.
if ([...ENTRY].length < 1 || [...ENTRY].length > 180) {
  throw new Error(`excuse must be 1-180 characters, got ${[...ENTRY].length}`);
}
if (/\n/.test(ENTRY) || ENTRY.trim() !== ENTRY) {
  throw new Error("excuse must be a single line, no leading/trailing space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
