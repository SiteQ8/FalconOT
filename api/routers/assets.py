from typing import List

from fastapi import APIRouter

from ..deps import load_data
from ..models import Asset, Finding

router = APIRouter()


@router.get("", response_model=List[Asset])
def list_assets():
    return load_data("assets")


@router.get("/findings", response_model=List[Finding])
def list_findings():
    return load_data("findings")
