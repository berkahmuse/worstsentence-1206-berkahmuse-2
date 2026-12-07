// The worst sentence in a code review, berkahmuse-2 entry.
// Angle: the safety switch that protected only the tester. The flag is
// on for every real user and off for the one account QA signed in with,
// so a green test pass certified the code path nobody will run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Hold on, this feature flag defaults to on for every user",
  "except the QA account, so the test pass we just celebrated",
  "only proved the old code still works.",
];
const line = parts.join(" ");

// Gate: UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...line].length;
if (
  chars < 1 ||
  chars > 280 ||
  line.trim() !== line ||
  line.includes("\n") ||
  !line.endsWith(".")
) {
  throw new Error(`gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
process.stdout.write(`${line}\nchars=${chars}\n`);
