#!/usr/bin/env python3
"""Update blog readTime in blog.js from cleaned article word counts."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOG_DIR = ROOT / "src/content/blog"
BLOG_JS = ROOT / "src/constants/blog.js"

sys.path.insert(0, str(Path(__file__).resolve().parent))
from content_quality import count_words  # noqa: E402


def read_time_label(words: int) -> str:
    minutes = max(3, round(words / 200))
    return f"{minutes} dk"


def main():
    text = BLOG_JS.read_text(encoding="utf-8")
    updated = 0

    for jsx in sorted(BLOG_DIR.glob("*.jsx")):
        slug = jsx.stem
        words = count_words(jsx.read_text(encoding="utf-8"))
        label = read_time_label(words)

        pattern = rf"(slug: '{re.escape(slug)}',[\s\S]*?readTime: ')[^']+(')"
        new_text, n = re.subn(pattern, rf"\g<1>{label}\2", text, count=1)
        if n:
            text = new_text
            updated += 1

    BLOG_JS.write_text(text, encoding="utf-8")
    print(f"Updated readTime for {updated} posts")


if __name__ == "__main__":
    main()
