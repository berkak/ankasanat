#!/usr/bin/env python3
"""Disable filler loops and 6000-word padding in legacy generator scripts."""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent

TARGETS = [
    "gen_en_cok_tercih_edilen_sac_modelleri.py",
    "gen_keratin_bakimi_rehberi.py",
    "gen_ombre_yaptirmadan_once.py",
    "gen_sac_boyama_fiyatlari.py",
    "gen_kadin_kuaforu_secme_rehberi.py",
    "gen_dip_acma_boyama.py",
    "gen_duz_sac_article.py",
    "generate-sac-yikama-blog.py",
]

FILLER_LOOP = re.compile(
    r"\n\s*for tmpl in FILLER_TEMPLATE:\n\s*html \+= p\(tmpl\.format\(label=label\)\)\n",
    re.MULTILINE,
)

EXPAND_BLOCK = re.compile(
    r"\n\s*if wc < 6000:.*?(?=\n\s*print\(f\"\{slug\})",
    re.DOTALL,
)

INTRO_X4 = re.compile(r"(\]\s*)\* 4")


def patch(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    original = text

    text = FILLER_LOOP.sub("\n    # filler removed — see content_quality.py\n", text)
    text = EXPAND_BLOCK.sub(
        "\n    # word-count padding removed — quality over length\n",
        text,
    )
    text = INTRO_X4.sub(r"\1", text)

    if text != original:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def main():
    changed = 0
    for name in TARGETS:
        p = ROOT / name
        if not p.exists():
            print(f"skip (missing): {name}")
            continue
        if patch(p):
            print(f"patched: {name}")
            changed += 1
        else:
            print(f"unchanged: {name}")
    print(f"\nPatched {changed} files")


if __name__ == "__main__":
    main()
