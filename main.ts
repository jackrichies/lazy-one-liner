import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "The Funniest Lazy One-Liner"
// (u-pad1221-the-funniest-lazy-one-liner-f1153ad7).
// The program writes exactly one joke — a single line about being lazy —
// to /output/entry.txt, where the judge reads it.
const entry =
  "I trained my dog to fetch my snacks — now we both lie here staring at the kitchen, waiting for the other one to crack.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
