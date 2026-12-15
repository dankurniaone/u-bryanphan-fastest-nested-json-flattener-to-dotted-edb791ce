import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = readdirSync(inDir)[0];
const rows = JSON.parse(readFileSync(inDir + '/' + file, 'utf8'));

const NEEDS_QUOTE = /[",\n\r]/;
const colIndex = new Map();
const colNames = [];
const flatRows = [];

function cell(v) {
  const t = typeof v;
  if (t === 'string') {
    return NEEDS_QUOTE.test(v)
      ? '"' + (v.includes('"') ? v.replaceAll('"', '""') : v) + '"'
      : v;
  }
  if (t === 'number' || t === 'boolean') return String(v);
  if (v === null) return '';
  if (t === 'object') {
    const s = JSON.stringify(v);
    return NEEDS_QUOTE.test(s)
      ? '"' + (s.includes('"') ? s.replaceAll('"', '""') : s) + '"'
      : s;
  }
  return String(v);
}

function walk(obj, prefix, pairs) {
  for (const k in obj) {
    const v = obj[k];
    const name = prefix === '' ? k : prefix + '.' + k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, pairs);
    } else {
      let idx = colIndex.get(name);
      if (idx === undefined) {
        idx = colNames.length;
        colIndex.set(name, idx);
        colNames.push(name);
      }
      pairs.push(idx, cell(v));
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const pairs = [];
  walk(rows[i], '', pairs);
  flatRows.push(pairs);
}

const sorted = colNames.slice().sort();
const n = sorted.length;
const pos = new Int32Array(n);
for (let i = 0; i < n; i++) pos[colIndex.get(sorted[i])] = i;

const out = new Array(flatRows.length + 1);
let header = '';
for (let i = 0; i < n; i++) {
  if (i) header += ',';
  const name = sorted[i];
  header += NEEDS_QUOTE.test(name)
    ? '"' + (name.includes('"') ? name.replaceAll('"', '""') : name) + '"'
    : name;
}
out[0] = header;

for (let r = 0; r < flatRows.length; r++) {
  const pairs = flatRows[r];
  const cells = new Array(n).fill('');
  for (let j = 0; j < pairs.length; j += 2) cells[pos[pairs[j]]] = pairs[j + 1];
  out[r + 1] = cells.join(',');
}

const outName = file.endsWith('.in') ? file.slice(0, -3) + '.out' : file + '.out';
writeFileSync(outDir + '/' + outName, out.join('\n') + '\n');
