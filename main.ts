import { mkdirSync, writeFileSync } from "node:fs";

// One line, exactly as Mom says it at the dinner table, every single night:
// called three times, rice going cold, phone down, fried chicken, the cat,
// wash your own plate — "Ibu bukan pembantumu" is the refrain the whole
// family can hear in her voice.
const line =
  "Nak, Ibu sudah panggil tiga kali — makan dulu, nasinya keburu dingin, HP-nya taruh dulu, ayam gorengnya nanti habis dimakan kucing, terus piringnya cuci sendiri, Ibu bukan pembantumu!";

if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(
    `entry length ${[...line].length} out of range 1-200 characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
