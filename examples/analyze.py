"""Zero-dependency summary analysis for Supermarket Food Nutrition Data (Munchy).

Run from the repository root:
    python3 examples/analyze.py
"""

from collections import Counter, defaultdict
import csv
from pathlib import Path
from statistics import median

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "data" / "csv" / "all-countries.csv"


def opt_float(val: str) -> float | None:
    return float(val) if val != "" else None


def fmt_median(items: list[dict[str, float | None]], key: str, fmt: str, unit: str = "") -> str:
    vals = [x[key] for x in items if x[key] is not None]
    if not vals:
        return "n/a"
    return f"{median(vals):{fmt}}{unit}"


def main() -> None:
    country_counts: Counter[str] = Counter()
    by_category: dict[str, list[dict[str, float | None]]] = defaultdict(list)

    with CSV_PATH.open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            country_counts[f"{row['country']} ({row['country_name']})"] += 1
            by_category[row["category"]].append(
                {
                    "kcal": opt_float(row["kcal"]),
                    "sugars_g": opt_float(row["sugars_g"]),
                    "salt_g": opt_float(row["salt_g"]),
                    "fibre_g": opt_float(row["fibre_g"]),
                    "protein_g": opt_float(row["protein_g"]),
                }
            )

    total = sum(country_counts.values())
    print(f"Total packaged foods: {total} across {len(country_counts)} countries\n")

    print("By country:")
    for label, count in country_counts.most_common():
        print(f"  {label:<24} {count:>4}")

    print("\nMedian nutrition per 100g by category (non-empty values):")
    print(f"  {'Category':<12} {'N':>4} {'kcal':>6} {'Sugar':>7} {'Salt':>6} {'Fibre':>7} {'Protein':>8}")
    for cat, items in sorted(by_category.items(), key=lambda kv: -len(kv[1])):
        print(
            f"  {cat:<12} {len(items):>4} "
            f"{fmt_median(items, 'kcal', '.0f'):>6} "
            f"{fmt_median(items, 'sugars_g', '.1f', 'g'):>7} "
            f"{fmt_median(items, 'salt_g', '.2f', 'g'):>6} "
            f"{fmt_median(items, 'fibre_g', '.1f', 'g'):>7} "
            f"{fmt_median(items, 'protein_g', '.1f', 'g'):>8}"
        )


if __name__ == "__main__":
    main()
