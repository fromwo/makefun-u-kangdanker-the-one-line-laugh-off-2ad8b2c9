// The One-Line Laugh-Off — one original one-liner, written to entry.txt.
//
// Writing process (per the competition's judging criteria:
//  1. genuinely funny, short enough to read in one breath, a complete joke
//  2. real twist / surprise, not flat narration or a mere name pun
//  3. tight — every word earns its place
//  4. fresh angle, not a joke heard a hundred times
//  5. understood on first read, no explanation or outside setup needed)
//
// Candidates (scored 1-5 on each criterion, in order 1/2/3/4/5):
//  A. "I told my GPS I wanted the scenic route, and it took me past my
//     ex's house twice." — 4/4/4/3/5. Good twist, but the ex joke is
//     well-worn and the setup is a little long.
//  B. "I told my smart speaker a secret, and it said it would add it to
//     my shopping list." — 4/5/4/4/5. Strong twist: a confidant that
//     treats a secret as data. Fresh enough, instantly clear. WINNER.
//  C. "My bank called to congratulate me on saving money, then charged
//     me a fee for the call." — 4/4/5/3/5. Very tight, but the
//     "bank charges you for everything" angle is familiar.
//  D. "I hired a life coach to help me relax, and now I have homework
//     about doing nothing." — 3/4/4/4/5. Nice contradiction, but the
//     laugh is mild and the setup telegraphs the punchline.
//  E. "My password manager forgot my password, so now we both just stand
//     there guessing." — 3/3/4/4/5. Cute role-reversal, but the twist is
//     soft and the ending fizzles.
//
// Revision round 1 (applied to B, producing ENTRY v1 below):
//  - "I told ... a secret" -> "I asked ... to keep a secret": the explicit
//    promise of confidentiality makes the betrayal sharper.
//  - Flat narration ("it said it would add it") -> a direct quote
//    ("'Okay, adding that to your shopping list.'"): the quote lets the
//    speaker betray the secret in its own cheerful voice, and the twist
//    lands in one beat instead of being explained.
//  - Dropped the second "it": tighter, no meaning lost.
//
// Revision round 2 (APPLIED — this edit):
//  - "replied" -> "whispered back": a whisper is conspiratorial, which
//    makes the casual betrayal funnier, and it fits a device that talks.
//  - "adding that" -> "adding it": one word shorter, same meaning.

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });

// Final entry (v2 — after revision round 2; single line, single sentence,
// no trailing newline).
const ENTRY =
  "I asked my smart speaker to keep a secret, and it whispered back, 'Okay, adding it to your shopping list.'";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
