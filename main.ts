// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// One line about the bargaining stage of a dying phone battery.
const entry =
  "At 1% I become a hostage negotiator with my own phone: 'Stay with me — the charger is two rooms away, and I believe in us.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
