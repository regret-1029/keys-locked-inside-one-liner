// One sentence, in the keys' own voice, for make.fun.
const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const ENTRY_LINE: string =
  "You hung me in your coat pocket on Tuesday, took the trash out in your slippers, and pulled the door shut, so technically I just stayed where the responsible adult put me.";

function main(): void {
  const line: string = ENTRY_LINE;

  if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
    throw new Error(
      `Entry must be a single line of 1-200 characters; got ${line.length}.`
    );
  }

  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
