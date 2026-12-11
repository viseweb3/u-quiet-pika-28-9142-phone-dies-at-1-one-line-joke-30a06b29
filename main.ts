// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line joke about a phone spending its last 1% of battery on the smallest possible reply.
const entry = "My phone at 1% becomes a Victorian heroine: it spends its last breath sending 'k' to a text that deserved a paragraph.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
