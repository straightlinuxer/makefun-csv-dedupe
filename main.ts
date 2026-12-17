// Entry for make.fun's "Fastest CSV Dedupe Sprint in Node".
// The bounty judges the text an entry writes, and its brief asks for one
// short Node program that dedupes CSV rows: this writes that program to
// /output/entry.txt.
const { mkdirSync, writeFileSync } = require('node:fs');

const entry = `// Dedupe CSV rows: keep the header once, drop exact duplicate data rows,
// keep the first occurrence in original order. Node, one pass, Set lookups.
import fs from 'node:fs';

const name = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + name, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // a single trailing empty line is ignored
const header = lines.shift() ?? '';
const seen = new Set();
const kept = [];
for (const row of lines) {
  if (seen.has(row)) continue;
  seen.add(row);
  kept.push(row);
}
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync(
  '/output/' + name.replace(/\\.in$/, '') + '.out',
  [header, ...kept].join('\\n') + '\\n',
);
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
