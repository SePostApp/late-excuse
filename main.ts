import { mkdirSync, writeFileSync } from "node:fs";

// Late-for-work excuse entry: one line, 102 chars (gate: 1-120).
// Setup (pigeon stole my badge) escalates absurdly: twenty minutes of
// negotiation in the car park, said straight-faced at the office door.
const EXCUSE =
  "A pigeon stole my badge on the way in, and I spent twenty minutes negotiating with it in the car park.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
