// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry (program/v1).
//
// The harness runs `node /bot/main.ts` (Node 22, standard library only, no
// network). The program writes one roast to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of 1–180
// characters, not only whitespace. This program enforces the gate on its
// own output and fails loudly instead of handing in a bad entry.
//
// PASS 2 (final line) — the lifeguard angle: the universal betrayal
// (five bars, no internet) plus a fresh, visual comparison. A lifeguard
// who can't swim is the one job you cannot fake — same as a router that
// shows full signal and delivers nothing. Short, one breath, punchline
// on the last two words. Rejected during this pass: "bodyguard who runs"
// (pass 1, flat cliche); "naughty child in the corner" (soft, wordy);
// "promise from someone who says I'll call you right back" (generic,
// the betrayal is about the network, not a person).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My Wi-Fi shows five bars and no internet, like a lifeguard who can't swim.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate self-check: 1–180 chars, not only whitespace, exactly one sentence.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) throw new Error(`entry is ${chars} chars, gate needs 1–180`);
if (!/\S/.test(LINE)) throw new Error('entry is only whitespace');
// One sentence: exactly one sentence-terminating mark, at the end.
if ((LINE.match(/[.!?]/g) ?? []).length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error('entry must be exactly one sentence');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
