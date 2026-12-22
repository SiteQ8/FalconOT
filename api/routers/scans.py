from typing import List, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from scanner.allowlist import outside
from scanner.plan import build_cmd, least_seconds

from ..deps import load_config, load_data

router = APIRouter()

# Version probes have stopped controllers, so they are kept for the servers of these levels.
SERVER_LEVELS = ("L3", "L3.5")


class ScanReq(BaseModel):
    targets: List[str] = Field(min_length=1)
    safe: bool = True
    top_ports: Optional[int] = Field(default=None, ge=1, le=1000)


@router.post("")
def plan_scan(req: ScanReq):
    """Write the scan down. Nothing here runs it."""
    cfg = load_config()
    stray = outside(req.targets, cfg.get("allowlist") or {})
    if stray:
        raise HTTPException(403, "Not in the allow list of config.yaml: " + ", ".join(stray))
    if not req.safe:
        servers = {a["ip"] for a in load_data("assets") if a.get("purdue") in SERVER_LEVELS}
        other = [t for t in req.targets if t not in servers]
        if other:
            raise HTTPException(403, "Version probes are for servers at level 3 and above: " + ", ".join(other))
    scan = cfg.get("scanner") or {}
    ports = req.top_ports or scan.get("top_ports", 100)
    delay = scan.get("delay_ms", 150)
    cmd = build_cmd(req.targets, ports, scan.get("host_timeout_ms", 60000), delay, req.safe)
    plan = {"plan": " ".join(cmd), "note": "FalconOT writes the plan and never runs it."}
    if req.safe:
        plan["least_seconds"] = least_seconds(len(req.targets), ports, delay)
    return plan
