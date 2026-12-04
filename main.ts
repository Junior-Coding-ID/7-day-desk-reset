// SPDX-License-Identifier: MIT
// 7-Day Desk Reset — Unkink Protocol
// Entry point for the make.fun "Seven-Day Desk-Break Plan" bounty.
// The plan text lives in entry.txt next to this file; this program only
// copies it byte-for-byte to the grader's output directory, then proves
// the copy is identical. It never edits, trims or re-encodes the text.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The plan file sits beside this script, wherever the repo is checked out.
const entryPath = fileURLToPath(new URL('./entry.txt', import.meta.url));

// The grader hands us its output directory through MAKEFUN_OUTPUT_DIR;
// plain local runs fall back to ./output next to this script.
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  || join(dirname(fileURLToPath(import.meta.url)), 'output');

mkdirSync(outDir, { recursive: true });

const plan = readFileSync(entryPath);

// Fail fast, with a readable reason, if the plan could never pass the
// bounty gate (UTF-8 text of 1 to 1000 characters, not only whitespace):
// better to crash loudly here than to hand the judge an invalid entry.
const planText = plan.toString('utf8');
if (planText.trim().length === 0 || planText.length > 1000) {
  throw new Error(
    `entry.txt fails the 1-1000 character gate: ${planText.length} characters`,
  );
}

const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, plan);

// Read the copy back and prove it matches the source byte for byte.
// The grader runs this program twice in separate sandboxes; a silent
// mismatch would ship a corrupted plan, so any difference is fatal.
const written = readFileSync(outPath);
if (!written.equals(plan)) {
  throw new Error('output mismatch: /output/entry.txt differs from entry.txt');
}

// Report what the gate scorer will see: characters, not bytes, decide
// the 1-to-1000 gate, so log both numbers for the build record.
const text = plan.toString('utf8');
console.log(`wrote ${outPath}: ${text.length} characters, ${plan.length} bytes`);
