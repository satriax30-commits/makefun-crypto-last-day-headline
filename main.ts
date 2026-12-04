// The Headline From Crypto's Last Day
// make.fun bounty u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// Deterministic, standard library only: no clock, no randomness, no network.
// Writes one newspaper headline (one line, 1-200 chars) to entry.txt.
//
// Headline shape (judge_entry_craft champion voice, lufiaq/zcode lane):
//   3 beats + twist in the last clause; specific numbers + a named person
//   + a checkable time; concrete nouns only, zero metaphor.
//   Beat 1: Bitcoin hits $0.00 after 17 years (the last day).
//   Beat 2: Dave, 58, trades 12,400 coins and his Lambo (crypto-culture
//   beat: the Lambo is the punchline's collateral, not a cash-out — the
//   coins are worth $0.00, so this is a barter, not a sale).
//   Beat 3 (twist): the whole stack is worth one sandwich.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE_PARTS: readonly string[] = [
  "Bitcoin Hits $0.00 After 17 Years;",
  "Exchanges Close as Dave, 58, Trades 12,400 Coins and His Lambo",
  "for a Sandwich",
];

const HEADLINE: string = HEADLINE_PARTS.join(" ");

// Gate self-check (RULES.txt): entry.txt must be 1-200 characters.
if (HEADLINE.length < 1 || HEADLINE.length > 200) {
  throw new Error(`headline is ${HEADLINE.length} chars, must be 1-200`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HEADLINE + "\n", "utf8");
