from typing import Optional
from pydantic import BaseModel


class TextIn(BaseModel):
    sid: str
    text: str


class SidIn(BaseModel):
    sid: str


class Analysis(BaseModel):
    stages: list[str]
    risk: float
    level: str
    alert: bool


class ChunkOut(Analysis):
    text: str = ""
    error: Optional[str] = None