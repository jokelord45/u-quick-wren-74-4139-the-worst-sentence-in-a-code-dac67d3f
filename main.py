#!/usr/bin/env python3
"""The Worst Sentence in a Code Review: writes the single most painful sentence you could hear in a code review to /output/entry.txt.

Reads the entry line from line.txt beside this file and writes it to
$MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
Standard library only, no network, deterministic.
"""

import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT_DIR = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))


def main() -> None:
    line = (HERE / "line.txt").read_text(encoding="utf-8").strip()
    # Enforce the bounty gate here: 1-280 UTF-8 characters, not only whitespace,
    # and a single line (the entry is one line, nothing else).
    if not line or len(line) > 280 or "\n" in line:
        raise SystemExit(f"entry line invalid: {len(line)} characters")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "entry.txt").write_text(line, encoding="utf-8")


if __name__ == "__main__":
    main()
