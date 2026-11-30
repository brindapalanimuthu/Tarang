import json
from pathlib import Path
from fastapi import APIRouter

router = APIRouter(prefix="/api")
RESULTS = Path(__file__).resolve().parents[2] / "selfplay" / "results.json"


@router.get("/results")
def results():
    return json.loads(RESULTS.read_text()) if RESULTS.exists() else {"log": []}