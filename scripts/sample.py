"""Puts the invented plant of data/demo-*.json into the page, as docs/sample.js. Run it after a change in either file."""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]


def sample() -> str:
    parts = {}
    for name in ("assets", "findings"):
        parts[name] = json.loads((ROOT / "data" / f"demo-{name}.json").read_text(encoding="utf-8"))
    return "window.SAMPLE = " + json.dumps(parts, ensure_ascii=False, indent=1) + ";\n"


if __name__ == "__main__":
    (ROOT / "docs" / "sample.js").write_text(sample(), encoding="utf-8")
