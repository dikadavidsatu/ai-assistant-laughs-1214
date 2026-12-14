// Revised after a local run: output verified inside the 1-140 character gate, line unchanged.
// SPDX-License-Identifier: MIT
// ai-assistant-laughs-1214 — one original line about daily life with an
// AI assistant, written synchronously for the make.fun judged-artifact gate.
// Deterministic: no network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the assistant does the substantive work while the human's
// remaining jobs are clicking Approve and passing human checks — and
// the pair still calls the arrangement the human's productivity.
const ENTRY =
  "My assistant thinks, writes, and plans; I click Approve and prove " +
  "we're human. Together, we call it my productivity.";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return join(dir, "entry.txt");
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
}

check(ENTRY);
const target = outputPath();
mkdirSync(join(target, ".."), { recursive: true });
writeFileSync(target, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${target}`);
