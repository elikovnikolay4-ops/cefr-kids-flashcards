#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Export CEFR kids flashcards from data/decks.json to an Anki-ready UTF-8 TSV file."""

from __future__ import annotations

import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DECKS_JSON = ROOT / "data" / "decks.json"
OUT_TSV = ROOT / "anki" / "cefr_kids_flashcards_anki.tsv"


def build_anki_rows() -> list[str]:
    """Convert all JSON decks into Anki front/back/tags tab-separated rows."""
    data = json.loads(DECKS_JSON.read_text(encoding="utf-8"))
    rows: list[str] = []

    for deck in data["decks"]:
        deck_id = html.escape(deck["id"])
        deck_title = html.escape(deck["title"])
        for card in deck["cards"]:
            en = html.escape(card["en"])
            phonetic = html.escape(card["phonetic"])
            ua = html.escape(card["ua"])
            example = html.escape(card["example"])

            front = f"<b>{en}</b><br><span style=\"color:#475569\">{phonetic}</span>"
            back = (
                f"<b>{ua}</b><br><i>{example}</i>"
                f"<br><small style=\"color:#64748b\">{deck_title}</small>"
            )
            tags = f"cefr::pre-a1-a2 deck::{deck_id}"
            rows.append(f"{front}\t{back}\t{tags}")

    return rows


def main() -> None:
    rows = build_anki_rows()
    OUT_TSV.parent.mkdir(parents=True, exist_ok=True)
    OUT_TSV.write_text("\n".join(rows) + "\n", encoding="utf-8")
    print(f"Exported {len(rows)} Anki flashcards -> {OUT_TSV}")


if __name__ == "__main__":
    main()
