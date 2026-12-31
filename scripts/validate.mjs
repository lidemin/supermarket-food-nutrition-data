// Zero-dependency validator for Supermarket Food Nutrition Data (Munchy).
// Run: node scripts/validate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch !== '\r') {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  if (rows.length === 0) return { headers: [], records: [] };
  const headers = rows[0];
  const records = rows.slice(1).map((r) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = r[idx] ?? ''; });
    return obj;
  });
  return { headers, records };
}

function assert(cond, msg) {
  if (!cond) throw new Error(`Validation failed: ${msg}`);
}

const jsonFiles = fs.readdirSync(path.join(root, 'data/json')).filter((f) => /^[A-Z]{2}\.json$/.test(f)).sort();
assert(jsonFiles.length === 10, `Expected 10 country JSON files, got ${jsonFiles.length}`);

let expectedTotal = 0;
const requiredMacroCols = ['fat_g', 'sat_fat_g', 'carbs_g', 'sugars_g', 'protein_g', 'salt_g'];
const optionalMacroCols = ['fibre_g'];

for (const file of jsonFiles) {
  const cc = file.slice(0, 2);
  const jsonItems = JSON.parse(fs.readFileSync(path.join(root, 'data/json', file), 'utf8'));
  const csv = parseCsv(fs.readFileSync(path.join(root, 'data/csv', `${cc}.csv`), 'utf8'));
  assert(csv.records.length === jsonItems.length, `${cc} CSV rows (${csv.records.length}) != JSON items (${jsonItems.length})`);
  expectedTotal += jsonItems.length;

  for (const r of csv.records) {
    assert(r.country === cc, `${cc}: unexpected country value "${r.country}"`);
    assert(/^\d{6,14}$/.test(r.code), `${cc}: invalid barcode "${r.code}"`);
    assert(r.brand.trim().length > 0, `${cc} ${r.code}: empty brand`);
    assert(r.name.trim().length > 0, `${cc} ${r.code}: empty name`);
    assert(r.ingredients.trim().length > 0, `${cc} ${r.code}: empty ingredients`);
    assert(r.kcal !== '', `${cc} ${r.code}: empty kcal`);
    const kcal = Number(r.kcal);
    assert(Number.isFinite(kcal) && kcal >= 0 && kcal <= 1000, `${cc} ${r.code}: kcal out of bounds (${r.kcal})`);
    for (const col of requiredMacroCols) {
      assert(r[col] !== '', `${cc} ${r.code}: empty ${col}`);
      const val = Number(r[col]);
      assert(Number.isFinite(val) && val >= 0 && val <= 100, `${cc} ${r.code}: ${col} out of bounds (${r[col]})`);
    }
    for (const col of optionalMacroCols) {
      if (r[col] !== '') {
        const val = Number(r[col]);
        assert(Number.isFinite(val) && val >= 0 && val <= 100, `${cc} ${r.code}: ${col} out of bounds (${r[col]})`);
      }
    }
  }
}

const allCsv = parseCsv(fs.readFileSync(path.join(root, 'data/csv/all-countries.csv'), 'utf8'));
assert(allCsv.records.length === expectedTotal, `all-countries.csv (${allCsv.records.length}) != sum (${expectedTotal})`);
assert(expectedTotal === 2473, `Expected 2473 total products, got ${expectedTotal}`);

const rankJson = JSON.parse(fs.readFileSync(path.join(root, 'rankings/rankings-index.json'), 'utf8'));
const rankCsv = parseCsv(fs.readFileSync(path.join(root, 'rankings/rankings-index.csv'), 'utf8'));
assert(rankJson.length === 476, `Expected 476 rankings in JSON, got ${rankJson.length}`);
assert(rankCsv.records.length === 476, `Expected 476 rankings in CSV, got ${rankCsv.records.length}`);
for (const r of rankCsv.records) {
  assert(r.url.startsWith('https://hellomunchy.com/'), `Unexpected ranking URL: ${r.url}`);
}

const topsFiles = fs.readdirSync(path.join(root, 'rankings/tops')).filter((f) => /^[A-Z]{2}\.json$/.test(f)).sort();
for (const file of topsFiles) {
  const raw = fs.readFileSync(path.join(root, 'rankings/tops', file), 'utf8');
  assert(!raw.includes('?app=1'), `rankings/tops/${file} still contains ?app=1`);
  JSON.parse(raw);
}

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'datapackage.json'), 'utf8'));
for (const res of pkg.resources) {
  const full = path.join(root, res.path);
  assert(fs.existsSync(full), `datapackage.json missing file: ${res.path}`);
}

console.log(`OK: ${jsonFiles.length} countries, ${expectedTotal} packaged foods, ${rankJson.length} rankings, ${topsFiles.length} podium feeds, ${pkg.resources.length} datapackage resources.`);
