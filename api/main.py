from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import assets, scans, shodan

app = FastAPI(title="FalconOT API", version="2.0.0")

# Only the page served on this machine may read the list of devices, not every site open in the browser.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://127.0.0.1:8080"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


app.include_router(assets.router, prefix="/api/assets", tags=["assets"])
app.include_router(scans.router, prefix="/api/scans", tags=["scans"])
app.include_router(shodan.router, prefix="/api/shodan", tags=["shodan"])
