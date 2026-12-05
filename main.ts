// The excuse a developer blurts out the instant the production database is gone.
// Writes the one line to /output/entry.txt (max 140 characters).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Good news: the migration worked. Bad news: it migrated production to /dev/null. The backup? That is staging now.";

mkdirSync("/output", { recursive: true });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
