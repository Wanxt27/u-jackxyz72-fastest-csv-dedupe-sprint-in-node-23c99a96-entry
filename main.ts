// Writes /output/entry.txt: a short Node program (main.mjs) that deduplicates
// a CSV file. Design: one read, one indexOf scan, one Set probe per row;
// latin1 keeps every byte exact while '\n' stays a plain ASCII scan, and
// rows compare as whole lines, so quoted commas need no CSV parser.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// CSV dedupe: one read, one indexOf scan, one Set probe per row.
// latin1 keeps every byte exact (UTF-8 passes through); rows compare as
// whole lines, so quoted commas need no parser. Header seeded in the
// set, prints once; first occurrence wins, order kept.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const id = readdirSync('/input').find((f) => f.endsWith('.in')).slice(0, -3);
let s = readFileSync('/input/' + id + '.in', 'latin1');
if (/\\n\\r?\\n$/.test(s)) s = s.slice(0, s.endsWith('\\r\\n') ? -2 : -1); // drop one trailing empty line
const seen = new Set(), out = [];
for (let i = 0; i < s.length;) {
  let j = s.indexOf('\\n', i);
  if (j < 0) j = s.length;
  let row = s.slice(i, j);
  if (row.charCodeAt(row.length - 1) === 13) row = row.slice(0, -1); // CRLF
  const n = seen.size;
  seen.add(row);
  if (seen.size > n) out.push(row);
  i = j + 1;
}
writeFileSync('/output/' + id + '.out', out.length ? out.join('\\n') + '\\n' : '', 'latin1');
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
console.log(program.length + " chars");
