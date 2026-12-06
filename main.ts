// Your Cat's Name and Why It's Called That — R1 entry.
// One line, 1-280 chars: the cat's name plus the true story behind it.
// The soup-bowl night is the whole joke: name, accident, and a cat
// who has run the kitchen ever since, all in a single breath.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Miso, because on her first night home she climbed into the miso soup, licked the broth off her whiskers, and has owned the kitchen ever since.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`entry length ${ENTRY.length} out of range 1-280`);
  }
  const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${out}`);
}

main();
