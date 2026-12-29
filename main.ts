import fs from "node:fs";

// Balanced brackets checker: one true/false verdict per input line.
// Only ( ) [ ] { } count, wherever they stand; every other byte is
// ignored. A line ends at LF and nowhere else, so empty lines and a
// trailing empty line each get their own verdict. The scan works on
// raw bytes: the six brackets and LF are ASCII, and no byte of a
// multi-byte UTF-8 character can equal an ASCII byte, so scripts,
// emoji, BOM and NUL bytes are ignored exactly as required. An
// explicit stack of owed closers handles deep nesting (10,800 open
// at once) with no recursion.

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
if (!name) throw new Error("no .in file in input directory");
const data = fs.readFileSync(inputDir + "/" + name);

const closerFor = new Map([
  [40, 41], // ( -> )
  [91, 93], // [ -> ]
  [123, 125], // { -> }
]);
const closers = new Set([41, 93, 125]);

const verdicts: string[] = [];
let stack: number[] = [];
let balanced = true;

function finishLine() {
  verdicts.push(balanced && stack.length === 0 ? "true" : "false");
  stack = [];
  balanced = true;
}

for (const byte of data) {
  if (byte === 10) {
    finishLine();
  } else if (closerFor.has(byte)) {
    stack.push(closerFor.get(byte) as number);
  } else if (closers.has(byte)) {
    if (stack.pop() !== byte) balanced = false;
  }
}
// Every input line ends with LF, so the loop already emitted one
// verdict per line; a non-empty file not ending in LF still gets a
// verdict for its last line, and an empty file has no lines at all.
if (data.length > 0 && data[data.length - 1] !== 10) finishLine();

// Self-check: one verdict per LF in the input (plus the unterminated
// last line handled above), each exactly "true" or "false".
let lineCount = 0;
for (const byte of data) if (byte === 10) lineCount++;
if (data.length > 0 && data[data.length - 1] !== 10) lineCount++;
if (verdicts.length !== lineCount) throw new Error("verdict count mismatch");
for (const verdict of verdicts) {
  if (verdict !== "true" && verdict !== "false") throw new Error("bad verdict");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  outputDir + "/" + name.replace(/\.in$/, ".out"),
  verdicts.length === 0 ? "" : verdicts.join("\n") + "\n",
);
