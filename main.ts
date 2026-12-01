// Sell Ice to a Penguin in One Line — entry for make.fun bounty
// u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624 ($2, 1st place).
//
// The program writes one pitch line to /output/entry.txt. The gate:
// UTF-8 text, 1–199 characters, not only whitespace. The judge then
// compares lines two at a time, most important first:
//  1. On subject: one line that pitches ice to a penguin.
//  2. Funnier: a real laugh on first read, not a tired pun.
//  3. More convincing: the penguin gets a reason to want the ice.
//  4. More original: sidesteps the snow, cold and fish jokes that a
//     hundred other lines will reach for.
//  5. Spends its 199 characters well: clean setup, sharp turn.
//
// The pitch (one line, no trailing newline):
//
//   "You already own an iceberg. This cube is the only ice in
//    Antarctica with a waiting list — hand-cut, slow-melting, and
//    it makes your drink taste like it has a reservation."
//
// Why this line, against the judge's brief:
// - On subject: it is a sales pitch for a cube of ice, addressed to
//   a penguin who already owns an iceberg — the absurdity is the joke.
// - Funny: the turn is status, not weather — ice so exclusive it has
//   a waiting list, in Antarctica, where ice is literally everywhere.
//   The closing image ("taste like it has a reservation") lands the laugh.
// - Convincing: the cube is given real selling points — hand-cut,
//   slow-melting — so the purchase feels like an upgrade, not a gag.
// - Original: no snow joke, no cold joke, no fish joke. The angle is
//   scarcity and prestige, which a hundred snow puns will not reach.
// - Tight: one setup sentence, one payoff sentence, nothing wasted,
//   and it stops well inside the 199-character cap.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The pitch is assembled from two beats so each part of the brief can
// be tuned on its own: the setup (you already own the free stuff)
// and the payoff (this cube is the exclusive one).
const SETUP = "You already own an iceberg. ";
const PAYOFF =
  "This cube is the only ice in Antarctica with a waiting list — " +
  "hand-cut, slow-melting, and it makes your drink taste like it has a reservation.";

const PITCH = [SETUP, PAYOFF].join("");

// The gate, checked before anything is written: 1–199 characters
// (counted as code points, so multi-byte text is measured the way a
// reader counts it), not only whitespace, and a single block of text
// with no line breaks.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`pitch must be 1-199 characters, got ${length}: ${JSON.stringify(text)}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single block of text, no line breaks");
  }
}

// The judge's first criterion is staying on subject: the line must
// pitch ice to a penguin, so it must name the ice and speak to the
// penguin's situation — a later wording tweak cannot silently drop
// either half of the sale.
function checkOnSubject(text: string): void {
  if (!/ice/i.test(text)) {
    throw new Error("pitch must name the ice it sells");
  }
  if (!/iceberg|penguin|Antarctica/i.test(text)) {
    throw new Error("pitch must speak to the penguin buyer");
  }
}

checkGate(PITCH);
checkOnSubject(PITCH);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

// Read back and verify the file is byte-for-byte the pitch:
// no trailing newline, nothing else attached.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PITCH) {
  throw new Error(
    `entry.txt mismatch: expected ${JSON.stringify(PITCH)}, got ${JSON.stringify(written)}`,
  );
}
console.log(`wrote ${[...PITCH].length} chars to /output/entry.txt: ${PITCH}`);
