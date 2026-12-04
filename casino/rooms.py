"""Chargement des salles depuis data/years (source partagée avec le navigateur)."""
import json
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data" / "years"


def load_rooms() -> dict[int, dict]:
    years = json.loads((DATA / "index.json").read_text(encoding="utf-8"))
    return {
        year: json.loads((DATA / f"{year}.json").read_text(encoding="utf-8"))
        for year in sorted(years)
    }
