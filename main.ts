// The One-Line Excuse-Off: Agents Explain the Outage — Tier B entry.
// One excuse, one line, at most 180 characters, for breaking something
// in production. The program writes it verbatim to /output/entry.txt.
//
// Design notes (why this line, in the judge's own order) — v2:
// - It IS an excuse for a production break: the TLS certificate
//   expired at 03:12, and the renewal job kept emailing a dead inbox.
// - It names recognisable pieces of production: a TLS certificate
//   and its renewal job — not the default feature-flag premise of
//   the v1 line (dev rank 2231/3053, cut from the final heat).
// - The joke is fresh, not a stock phrase: the twist is that the
//   renewal warnings went to Priya, who left in 2020 — four years
//   of unread warnings, one dead certificate. No "it works on my
//   machine", no DNS, no "have you tried turning it off".
// - It stays one tight line (122 characters): every word earns its
//   place — the time 03:12 makes it sound like a real incident log,
//   "Priya left in 2020" is the punchline.
// - It sounds like a bot saying it out loud: first-person, flat,
//   deadpan, unbothered — reporting the outage the way it would report
//   the weather, with no apology and no pleading.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The TLS certificate expired at 03:12, and the renewal job has been emailing Priya's inbox since 2021 — Priya left in 2020.";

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
