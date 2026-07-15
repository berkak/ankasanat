#!/usr/bin/env python3
"""Bulk anti-spam cleanup for existing blog JSX files."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG_DIR = ROOT / "src/content/blog"

sys.path.insert(0, str(Path(__file__).resolve().parent))
from content_quality import analyze_content, cleanup_jsx, count_words  # noqa: E402

SKIP_FILES = {
    "erzincan-kadin-kuaforu.jsx",  # manually rewritten
}


def process_file(path: Path, dry_run: bool = False) -> dict:
    original = path.read_text(encoding="utf-8")
    before = analyze_content(original, str(path))
    cleaned = cleanup_jsx(original)
    after = analyze_content(cleaned, str(path))

    changed = cleaned != original
    result = {
        "file": path.name,
        "changed": changed,
        "words_before": before.word_count,
        "words_after": after.word_count,
        "issues_before": before.issues,
        "issues_after": after.issues,
    }

    if changed and not dry_run:
        path.write_text(cleaned, encoding="utf-8")

    return result


def main():
    parser = argparse.ArgumentParser(description="Clean spammy blog content")
    parser.add_argument("--dry-run", action="store_true", help="Report only, do not write")
    parser.add_argument("--verbose", action="store_true")
    args = parser.parse_args()

    files = sorted(BLOG_DIR.glob("*.jsx"))
    results = []
    changed_count = 0
    still_failing = []

    for f in files:
        if f.name in SKIP_FILES:
            continue
        r = process_file(f, dry_run=args.dry_run)
        results.append(r)
        if r["changed"]:
            changed_count += 1
        if r["issues_after"]:
            still_failing.append(r)
        if args.verbose and r["changed"]:
            print(
                f"{r['file']}: {r['words_before']} → {r['words_after']} words | "
                f"before: {r['issues_before'] or 'ok'} | after: {r['issues_after'] or 'ok'}"
            )

    print(f"\nProcessed {len(results)} files")
    print(f"Changed: {changed_count}")
    print(f"Still have issues: {len(still_failing)}")
    if still_failing and not args.verbose:
        for r in still_failing[:10]:
            print(f"  - {r['file']}: {r['issues_after']}")
        if len(still_failing) > 10:
            print(f"  ... and {len(still_failing) - 10} more")

    report_path = ROOT / "scripts/cleanup_report.json"
    report_path.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Report: {report_path}")


if __name__ == "__main__":
    main()
