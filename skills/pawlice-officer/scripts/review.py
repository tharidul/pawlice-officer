"""Compare supplied, redacted observations with the catalog. No network access."""
import argparse
from collections import Counter
import json
import math
from pathlib import Path
import re

REFERENCE = Path(__file__).resolve().parents[1] / "references/checks.json"
RULES = {rule["id"]: rule for rule in json.loads(REFERENCE.read_text())}
PENDING = "MANUAL-REVIEW"


def conditions(rule):
    for test in rule["criteria"].split():
        field, op, expected = re.fullmatch(r"([a-z_]+)(<=|>|=)(.+)", test).groups()
        yield field, op, [json.loads(x) for x in expected.split("/")]


def compare(field, value, op, targets):
    """Unknown or malformed measurements must never turn into a pass."""
    if isinstance(targets[0], bool):
        return value is targets[0] if type(value) is bool else None
    if type(value) not in (int, float) or value < 0:
        return None
    if isinstance(value, float) and not math.isfinite(value):
        return None
    if field == "http_status" and not 100 <= value <= 599:
        return None
    if not field.endswith("_ms") and field != "cls" and type(value) is not int:
        return None
    if op == "<=":
        return value <= targets[0]
    if op == ">":
        return value > targets[0]
    return value in targets


def evaluate(rule, sample):
    if not isinstance(sample, dict):
        return PENDING, "No sample"
    evidence = sample.get("evidence")
    if not isinstance(evidence, str) or not evidence.strip():
        return PENDING, "Record the evidence or the reason for exclusion"
    observed = sample.get("observed", {})
    if set(sample) - {"applies", "evidence", "observed"}:
        return PENDING, "Unexpected sample fields"
    if sample.get("applies") is False and isinstance(observed, dict) and all(
            value is None for value in observed.values()):
        return "N/A", evidence
    if sample.get("applies") is not True or not isinstance(observed, dict):
        return PENDING, evidence + " · Confirm scope and observations"
    checks = list(conditions(rule))
    unexpected = set(observed) - {field for field, _, _ in checks}
    missing, mismatches = sorted(unexpected), []
    for field, op, targets in checks:
        result = compare(field, observed.get(field), op, targets)
        if result is None:
            missing.append(field)
        elif not result:
            mismatches.append(field)
    notes = []
    if mismatches:
        notes.append("Check " + ", ".join(mismatches))
    if missing:
        notes.append("Missing or invalid fields " + ", ".join(missing))
    status = rule["on_mismatch"] if mismatches else PENDING if missing else "PASS"
    return status, " · ".join([evidence, *notes])


def review(samples):
    if not isinstance(samples, dict) or set(samples) - RULES.keys():
        raise ValueError("Use an object keyed by known check IDs")
    rows = []
    for key, rule in RULES.items():
        status, note = evaluate(rule, samples.get(key))
        rows.append(dict(id=key, title=rule["title"], status=status, evidence=note,
                         recheck=rule["guide"], source=rule["source"]))
    return {"counts": dict(Counter(row["status"] for row in rows)), "checks": rows}


def unique_keys(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"Duplicate field {key}")
        obj[key] = value
    return obj


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("file", type=Path, nargs="?", help="JSON observations")
    parser.add_argument("--template", action="store_true", help="Print blank fields")
    args = parser.parse_args()
    if args.template:
        result = {key: dict(applies=None, evidence="", observed={
            field: None for field, _, _ in conditions(rule)
        }) for key, rule in RULES.items()}
    elif args.file:
        try:
            result = review(json.loads(args.file.read_text(), object_pairs_hook=unique_keys))
        except (OSError, ValueError) as error:
            parser.error(str(error))
    else:
        parser.error("Supply an observations file or --template")
    print(json.dumps(result, indent=2, ensure_ascii=False))
