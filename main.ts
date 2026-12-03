import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line office joke, written to /output/entry.txt.
// No trailing newline: the file must hold exactly one line, 1-200 chars.
const JOKE =
  "I spent an hour nodding on mute and left the meeting owning a project I never actually agreed to.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE, "utf8");
