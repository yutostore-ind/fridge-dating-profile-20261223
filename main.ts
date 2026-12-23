import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: the dating profile a fridge would write about its owner,
// based on what it sees inside itself every night.
const LINE =
  "Ready to commit: he opens me 14 times a night hoping new food has moved in next to his 11 condiments, so commitment issues are not his problem.";

const MAX_ENTRY_CHARS = 280;

function validate(line: string): void {
  if (!line.trim()) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("entry must not have leading/trailing or double spaces");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_ENTRY_CHARS}-character limit`,
    );
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim()) return fromEnv;
  return "/output";
}

function main(): void {
  validate(LINE);
  let dir = outputDir();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    dir = join(process.cwd(), "output");
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
