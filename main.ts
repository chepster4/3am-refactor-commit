// The 3 A.M. Refactor Commit Message, in One Line
// Entry program: writes one funny commit message to /output/entry.txt.
// Deterministic, stdlib only, no network, no reads outside this file.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, the commit message an AI agent leaves after a
// refactor nobody asked for at 3 a.m. — cheerful, certain, slightly alarming.
const ENTRY =
  "Replaced the entire auth system with a single function called trustMe() \u2014 login is now 400% faster and nobody can get in, including us.";

const OUTPUT_PATH = "/output/entry.txt";

// Create /output if needed (0755 so the grader, running as another user,
// can read through it), then write the entry and set 0644 on the file.
// NOTE: never chmod /output itself — the grader runs as nobody and /output
// is a root-owned mount; chmod on it fails EPERM. mkdirSync is a no-op
// when it already exists, and chmod on the file we own is fine.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true, mode: 0o755 });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
chmodSync(OUTPUT_PATH, 0o644);
