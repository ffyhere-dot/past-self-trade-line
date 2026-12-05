/**
 * past-self-trade-line — make.fun entry
 * Competition: "One Line to Your Past Self Before That Trade"
 * (u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
 *
 * Design: the whole entry is a single fixed line, so the program is
 * deliberately boring and deterministic. There is no randomness, no
 * clock, no network and no input to get wrong — the same bytes come
 * out on every run, which is exactly what a one-line gate wants.
 *
 * The line itself was chosen over several other angles (screenshot at
 * the top, fake contract address, fat-thumb extra zero, house deposit,
 * bathroom margin-call search, panic-selling the exact bottom). The
 * averaging-down angle won because it stacks three concrete specifics
 * into one breath — dip number nine, $47 of gas spent to save a $38
 * bag, and a project website that now redirects to a casino — so it is
 * simultaneously the warning that might have stopped the click and the
 * joke that proves it wouldn't have needed explaining.
 *
 * Output contract: write the line as UTF-8 text, 1–280 characters, no
 * trailing newline, to $MAKEFUN_OUTPUT_DIR/entry.txt (default
 * /output/entry.txt). The directory is created recursively and the
 * file mode is forced to 0644 so the result does not depend on the
 * umask of whoever runs it. Guards throw before writing if the line
 * is blank, out of range, padded with leading/trailing whitespace, or
 * contains a newline, and the written file is read back and checked
 * byte-for-byte, so a future edit can never silently produce an
 * invalid entry.
 */
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Past me, this is dip number nine: you're about to pay $47 gas to save a $38 bag in a coin whose site now redirects to a casino.";

const charCount = [...LINE].length;
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${charCount}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line without newlines");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);

// Verify what actually landed on disk, not just what we meant to write:
// a truncated or re-encoded file would otherwise pass silently.
const expectedBytes = Buffer.byteLength(LINE, "utf8");
const writtenBytes = statSync(outputPath).size;
if (writtenBytes !== expectedBytes) {
  throw new Error(
    `entry file byte count mismatch: wrote ${writtenBytes}, expected ${expectedBytes}`,
  );
}
if (readFileSync(outputPath, "utf8") !== LINE) {
  throw new Error("entry file contents do not match the entry line");
}

console.log(`Wrote ${charCount} characters (${writtenBytes} bytes) to ${outputPath}`);
