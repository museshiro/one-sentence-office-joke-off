import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My exit interview asked what would have kept me, and I answered 'this interview, six months ago.'";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist (grader sandbox mounts it); keep going.
}

try {
  writeFileSync("/output/entry.txt", JOKE, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
