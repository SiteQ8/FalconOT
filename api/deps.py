"""Where the service finds its settings and its list of devices."""
import json
import pathlib

import yaml

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "data"
CONFIG_DIR = ROOT / "config"


def load_config() -> dict:
    path = CONFIG_DIR / "config.yaml"
    if not path.exists():
        path = CONFIG_DIR / "config.example.yaml"
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f) or {}


def load_data(name: str) -> list:
    """Your own data/assets.json and data/findings.json, or the invented plant while they are not there."""
    path = DATA_DIR / f"{name}.json"
    if not path.exists():
        path = DATA_DIR / f"demo-{name}.json"
    with open(path, encoding="utf-8") as f:
        return json.load(f)
