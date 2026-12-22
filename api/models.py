from typing import List, Literal, Optional

from pydantic import BaseModel


class Asset(BaseModel):
    id: str
    name: str
    ip: str
    type: str
    purdue: Literal["L0", "L1", "L2", "L3", "L3.5"]
    ports: List[int] = []
    tags: List[str] = []
    name_ar: Optional[str] = None


class Finding(BaseModel):
    asset_id: str
    severity: Literal["critical", "high", "medium", "low"]
    title: str
    remediation: str
    title_ar: Optional[str] = None
    remediation_ar: Optional[str] = None
