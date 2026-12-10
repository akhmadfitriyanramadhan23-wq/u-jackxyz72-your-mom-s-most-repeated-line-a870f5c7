// Your Mom's Most Repeated Line — make.fun entry
// Writes the single most-repeated line from my mother to /output/entry.txt.
// The line opens every phone call the same way: "It's me, your mother —"
// then the dinner-table order that never changes, rice and fried chicken
// already on the plate while it's still hot, closed with the flat warning
// not to come back claiming she forgot to eat again.
// One line only, 1-200 characters, plain text, no list, no paragraph.
//
// Revision note (worker session, 10 Dec 2026): header documentation added
// after the first verification run — the entry line itself is unchanged
// (185 characters, verified byte-identical output before and after).
//
// Run with: node main.ts  (Node.js 22.18+, standard library only)
// Output: /output/entry.txt — exactly one line plus a trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's me, your mother — eat first before you go anywhere, I already put rice and fried chicken on your plate while it's still hot, and don't come back telling me you forgot to eat again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
