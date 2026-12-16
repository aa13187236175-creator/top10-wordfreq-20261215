// Fastest top-10 word frequency in Node.
// Input: ASCII text, lowercase a-z words separated by whitespace
// (spaces, tabs, LFs, CRs). Output: the ten most frequent words,
// "word count" per line, highest count first, ties in ascending
// byte order. One pass over the buffer; a Map counts exactly, so
// words like "constructor" and hash-colliding words stay distinct.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in")) || readdirSync(inDir)[0];
const buf = readFileSync(join(inDir, name));

const counts = new Map<string, number>();
let start = -1;
for (let i = 0; i <= buf.length; i++) {
  const b = i < buf.length ? buf[i] : 32;
  if (b >= 97 && b <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const word = buf.toString("latin1", start, i);
    counts.set(word, (counts.get(word) || 0) + 1);
    start = -1;
  }
}

const entries = [...counts.entries()];
entries.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
const ranked = entries.slice(0, 10);

mkdirSync(outDir, { recursive: true });
const body = ranked.map(([w, c]) => w + " " + c).join("\n");
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")),
              ranked.length ? body + "\n" : "");
