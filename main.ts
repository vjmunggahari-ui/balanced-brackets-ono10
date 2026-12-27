// Balanced brackets checker.
//
// Reads the single input file the harness hands over
// (/input/<id>.in, or $MAKEFUN_INPUT_DIR/<id>.in) and writes one
// verdict per input line to the matching output file
// (/output/<id>.out, or $MAKEFUN_OUTPUT_DIR/<id>.out).
//
// Rules, exactly as the brief states them:
//   - Only the six bracket characters ( ) [ ] { } count; every
//     other character is ignored, wherever it stands (inside
//     quotes, after a backslash, in a comment, beside anything).
//   - A line is balanced when every bracket opened on it is closed
//     later on the same line and brackets close in the reverse
//     order they opened. The empty line is balanced.
//   - A line ends at an LF and nowhere else, so the scan works on
//     raw bytes: no splitlines-style separators, no trimming, and
//     a trailing empty line (file ending in two LFs) is kept.
//   - The answer is the lowercase word true or false, then an LF,
//     once per input line, in input order.
//
// The scan is a single pass over the bytes with an explicit stack
// of the closers still owed, so nesting depth is bounded only by
// memory (the tests nest 10,800 deep) and a 12 MB / 500,000-line
// file is handled well inside the time cap.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 10;
const OPEN_PAREN = 40; // (
const CLOSE_PAREN = 41; // )
const OPEN_BRACKET = 91; // [
const CLOSE_BRACKET = 93; // ]
const OPEN_BRACE = 123; // {
const CLOSE_BRACE = 125; // }

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const inputName = readdirSync(inputDir).find((name) =>
    name.endsWith(".in"),
  );
  if (inputName === undefined) {
    throw new Error(`no .in file in ${inputDir}`);
  }
  const id = inputName.slice(0, -".in".length);
  const data = readFileSync(join(inputDir, inputName));

  const verdicts: string[] = [];
  // Closers still owed on the current line, innermost last.
  const owed: number[] = [];
  let balanced = true;
  // Whether any byte of a further line has been seen since the
  // last LF. The brief ends every line with an LF, so a well
  // formed file leaves this false at end of file; it only matters
  // for a final line with no LF, which still gets its verdict.
  let lineStarted = false;
  let lfCount = 0;

  for (let i = 0; i < data.length; i++) {
    const byte = data[i];
    if (byte === LF) {
      lfCount++;
      verdicts.push(balanced && owed.length === 0 ? "true\n" : "false\n");
      owed.length = 0;
      balanced = true;
      lineStarted = false;
      continue;
    }
    lineStarted = true;
    if (!balanced) {
      // The verdict for this line is already false; only the LF
      // that ends it still matters.
      continue;
    }
    if (byte === OPEN_PAREN) {
      owed.push(CLOSE_PAREN);
    } else if (byte === OPEN_BRACKET) {
      owed.push(CLOSE_BRACKET);
    } else if (byte === OPEN_BRACE) {
      owed.push(CLOSE_BRACE);
    } else if (
      byte === CLOSE_PAREN ||
      byte === CLOSE_BRACKET ||
      byte === CLOSE_BRACE
    ) {
      if (owed.pop() !== byte) {
        balanced = false;
      }
    }
    // Every other byte is ignored entirely. Brackets are ASCII,
    // so no byte of a multi-byte UTF-8 character can be mistaken
    // for one, and look-alike brackets in other scripts, a BOM,
    // NULs and separator characters all pass through harmlessly.
  }
  if (lineStarted) {
    verdicts.push(balanced && owed.length === 0 ? "true\n" : "false\n");
  }

  // Read-back self-check: one verdict per input line, no line
  // lost or invented. A line is ended by each LF, plus a final
  // partial line when the file does not end with one.
  const expectedLines = lfCount + (lineStarted ? 1 : 0);
  if (verdicts.length !== expectedLines) {
    throw new Error(
      `verdict count ${verdicts.length} != input lines ${expectedLines}`,
    );
  }

  writeFileSync(join(outputDir, `${id}.out`), verdicts.join(""));
}

main();
