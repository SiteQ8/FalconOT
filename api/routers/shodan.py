from typing import List, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from scanner.allowlist import outside
from scanner.shodan_client import find_assets

from ..deps import load_config

router = APIRouter()


class ShodanQuery(BaseModel):
    cidrs: List[str] = []
    org: Optional[str] = None


@router.post("/search")
def shodan_search(q: ShodanQuery):
    """What Shodan already holds about your own addresses, or about your organisation by its name in config.yaml."""
    cfg = load_config()
    if not (cfg.get("shodan") or {}).get("enabled", True):
        raise HTTPException(403, "Shodan is turned off in config.yaml")
    if not q.cidrs and not q.org:
        raise HTTPException(400, "Give cidrs or org")
    stray = outside(q.cidrs, cfg.get("allowlist") or {})
    if stray:
        raise HTTPException(403, "Not in the allow list of config.yaml: " + ", ".join(stray))
    if q.org and q.org != cfg.get("org_name"):
        raise HTTPException(403, "org has to be the org_name of config.yaml")
    return find_assets(q.cidrs, q.org)
