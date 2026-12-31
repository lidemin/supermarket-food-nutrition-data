# Supermarket Food Nutrition Data (Munchy)

Clean, machine-readable nutrition per 100g and ingredient lists for **2,473 packaged supermarket foods across 10 countries**, plus an index of **476 curated supermarket food rankings across 34 countries** and **5 live podium feeds (310 ranked food groups)**.

No API key, no login, no scraping needed — ready for CSV, JSON, pandas, DuckDB, and Frictionless Data workflows.

> Live open-data page: [hellomunchy.com/data/](https://hellomunchy.com/data/) · Release: `v2026.12` (updated 2026-12-31)

## What's inside

| Path | Contents | Format |
| --- | --- | --- |
| [`data/csv/all-countries.csv`](data/csv/all-countries.csv) | All 2,473 packaged foods in one flat table | CSV (UTF-8, RFC-4180) |
| `data/csv/<CC>.csv` | One CSV per country (AU, CA, DE, ES, FR, GB, IE, IT, NZ, US) | CSV |
| `data/json/<CC>.json` | Raw JSON parity with `hellomunchy.com/data/<CC>.json` | JSON |
| [`rankings/rankings-index.csv`](rankings/rankings-index.csv) · [`.json`](rankings/rankings-index.json) | Index of 476 curated food rankings across 34 countries | CSV & JSON |
| `rankings/tops/<CC>.json` | Podium feeds for AU (80), DE (58), FR (57), GB (61), US (54) | JSON |
| [`datapackage.json`](datapackage.json) | Frictionless Data v1 tabular manifest | JSON |
| [`scripts/validate.mjs`](scripts/validate.mjs) | Zero-dependency integrity checker | Node.js |
| [`examples/analyze.py`](examples/analyze.py) | Zero-dependency summary script | Python 3 |

## Countries (2,473 foods)

| Country | Code | Foods | Categories | Files |
| --- | --- | ---: | ---: | --- |
| United Kingdom | `GB` | 359 | 13 | [`GB.csv`](data/csv/GB.csv) · [`GB.json`](data/json/GB.json) |
| France | `FR` | 356 | 13 | [`FR.csv`](data/csv/FR.csv) · [`FR.json`](data/json/FR.json) |
| Germany | `DE` | 317 | 12 | [`DE.csv`](data/csv/DE.csv) · [`DE.json`](data/json/DE.json) |
| United States | `US` | 284 | 13 | [`US.csv`](data/csv/US.csv) · [`US.json`](data/json/US.json) |
| Italy | `IT` | 260 | 11 | [`IT.csv`](data/csv/IT.csv) · [`IT.json`](data/json/IT.json) |
| Canada | `CA` | 222 | 11 | [`CA.csv`](data/csv/CA.csv) · [`CA.json`](data/json/CA.json) |
| Australia | `AU` | 205 | 13 | [`AU.csv`](data/csv/AU.csv) · [`AU.json`](data/json/AU.json) |
| Ireland | `IE` | 199 | 12 | [`IE.csv`](data/csv/IE.csv) · [`IE.json`](data/json/IE.json) |
| Spain | `ES` | 192 | 9 | [`ES.csv`](data/csv/ES.csv) · [`ES.json`](data/json/ES.json) |
| New Zealand | `NZ` | 79 | 12 | [`NZ.csv`](data/csv/NZ.csv) · [`NZ.json`](data/json/NZ.json) |

## Categories (median per 100g)

| Category | Foods | kcal | Sugars | Salt | Fibre | Protein |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `yogurt` | 382 | 63 | 4.0g | 0.11g | 0.0g | 7.8g |
| `cereal` | 378 | 375 | 3.0g | 0.03g | 10.0g | 12.0g |
| `fish` | 346 | 151 | 0.0g | 0.89g | 0.0g | 23.0g |
| `cheese` | 250 | 95 | 3.6g | 0.54g | 0.0g | 10.3g |
| `nuts` | 250 | 617 | 4.6g | 0.01g | 7.1g | 20.0g |
| `cracker` | 216 | 380 | 1.1g | 0.49g | 5.7g | 9.9g |
| `bread` | 203 | 244 | 2.7g | 0.93g | 6.1g | 9.8g |
| `soup` | 199 | 46 | 1.3g | 0.50g | 1.2g | 2.1g |
| `sauce` | 80 | 31 | 3.7g | 0.22g | 1.4g | 1.4g |
| `beans` | 57 | 85 | 4.4g | 0.53g | 4.3g | 4.6g |
| `iceCream` | 52 | 126 | 18.0g | 0.07g | 0.5g | 2.1g |
| `cerealBar` | 48 | 417 | 19.0g | 0.10g | 8.3g | 8.3g |
| `crisps` | 7 | 392 | 3.3g | 1.30g | 14.0g | 20.0g |
| `spread` | 5 | 602 | 5.2g | 0.10g | 7.7g | 26.9g |

## Filtering & data quality

The 10 country lists are derived from [Open Food Facts](https://world.openfoodfacts.org/) and filtered with Munchy's quality checks:

- Complete, believable per-100g nutrition values (no negative numbers, macros ≤ 100g, energy ≤ 1,000 kcal)
- Non-empty ingredient list present
- Updated within the last four years
- Scanned at least twice on Open Food Facts
- Select names and nutrition values corrected directly from pack photos

**Numeric precision note:** `data/json/<CC>.json` preserves raw floating-point values for exact parity with `hellomunchy.com/data/<CC>.json`. CSV exports round nutrition columns to at most 2 decimal places for readability.

## Data dictionary (`data/csv/*.csv`)

| Column | Type | Description |
| --- | --- | --- |
| `country` | string | ISO 3166-1 alpha-2 code (`AU`, `CA`, `DE`, `ES`, `FR`, `GB`, `IE`, `IT`, `NZ`, `US`) |
| `country_name` | string | Full country name in English |
| `code` | string | Product barcode (stored as string to preserve leading zeros) |
| `brand` | string | Brand or supermarket own-brand name |
| `name` | string | Product name |
| `category` | string | Aisle / food group (`yogurt`, `cereal`, `fish`, `cheese`, `bread`, etc.) |
| `kind` | string | Optional sub-type within the category (may be empty) |
| `kcal` | number | Energy per 100g (kilocalories) |
| `fat_g` | number | Total fat per 100g (grams) |
| `sat_fat_g` | number | Saturated fat per 100g (grams) |
| `carbs_g` | number | Carbohydrates per 100g (grams) |
| `sugars_g` | number | Total sugars per 100g (grams) |
| `fibre_g` | number | Dietary fibre per 100g (grams; may be empty when omitted on the label) |
| `protein_g` | number | Protein per 100g (grams) |
| `salt_g` | number | Salt per 100g (grams) |
| `serving_g` | number | Declared serving size in grams (may be empty) |
| `scans` | integer | Number of Open Food Facts scans recorded |
| `ingredients` | string | Ingredient list text (multiple entries joined with ` \| `) |

### Sample JSON record (`data/json/AU.json`)

```json
{
  "code": "9300601414475",
  "brand": "Coles",
  "name": "Baked Beans",
  "category": "beans",
  "per100": {
    "kcal": 93.326047619048,
    "fat": 0.95238095238095,
    "satFat": 0.95238095238095,
    "carbs": 15.047619047619,
    "sugars": 6.6666666666667,
    "fibre": 5.3333333333333,
    "protein": 4.5714285714286,
    "saltG": 0.8
  },
  "ingredients": [
    "Navy Beans (49%), Water, Sugar, Tomato Paste (4%), Modified Maize Starch (1422), Salt, Natural Flavours, Paprika Extract Suitable for vegetarians and vegans."
  ],
  "serving": 105,
  "scans": 2
}
```

## Quickstart

### DuckDB (query directly over HTTPS)

```sql
SELECT category, COUNT(*) AS n, ROUND(MEDIAN(sugars_g), 1) AS median_sugar_g
FROM read_csv('https://raw.githubusercontent.com/lidemin/supermarket-food-nutrition-data/main/data/csv/all-countries.csv', types={'code': 'VARCHAR'})
GROUP BY category
ORDER BY n DESC;
```

### Python (`pandas`)

```python
import pandas as pd

url = "https://raw.githubusercontent.com/lidemin/supermarket-food-nutrition-data/main/data/csv/all-countries.csv"
df = pd.read_csv(url, dtype={"code": str})
print(df.groupby("country")[["sugars_g", "salt_g", "fibre_g"]].median().round(2))
```

### Node.js (validate locally)

```bash
node scripts/validate.mjs
python3 examples/analyze.py
```

## About Munchy

These lists power **Munchy** (*Munchy, the hamster that reads food labels*) — a free-to-download iOS and Android food label scanner that tells you what's really healthy with one clear A–E grade (Nutri-Score 2023 base plus rules for sweeteners, additives, and partially hardened oil), plain-English ingredient notes, and healthier local alternatives. Fixed rules in code set every grade and ranking; AI only reads label photos and writes short notes. No brand pays, no ads, no account required.

- Open data page: [hellomunchy.com/data/](https://hellomunchy.com/data/)
- Scoring methodology: [hellomunchy.com/how-munchy-picks/](https://hellomunchy.com/how-munchy-picks/)
- Compare two foods in your browser: [hellomunchy.com/which-is-healthier/](https://hellomunchy.com/which-is-healthier/)
- Food label quiz: [hellomunchy.com/quiz/](https://hellomunchy.com/quiz/)
- Download the app: [App Store](https://apps.apple.com/app/id6816785517?pt=127315553&ct=gh-data&mt=8) · [Google Play](https://play.google.com/store/apps/details?id=ai.doola.munchy&referrer=utm_source%3Dgithub%26utm_medium%3Dreadme%26utm_campaign%3Dgh-data)

> **Scope & disambiguation:** Munchy (hellomunchy.com) is made by **WOOSOO PTY LTD** and is not affiliated with the Malaysian snack brand Munchy's or with the owners of Nutri-Score. Data reflects general product facts, not medical or dietary advice. Recipes change — always check the physical pack.

## Licence & attribution

- **Data (`data/`):** [Open Database License (ODbL) 1.0](LICENSE-ODbL-1.0.txt) (individual contents under DbCL 1.0), derived from [Open Food Facts](https://world.openfoodfacts.org/). If you reuse or adapt the data, please credit both **Open Food Facts** and **Munchy (hellomunchy.com/data/)** and share adaptations under ODbL 1.0.
- **Scripts & examples (`scripts/`, `examples/`):** [MIT License](LICENSE-MIT.txt).
