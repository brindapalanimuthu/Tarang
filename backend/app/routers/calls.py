from fastapi import APIRouter, File, Form, UploadFile
from ..schemas import Analysis, ChunkOut, SidIn, TextIn
from ..services import sessions
from ..services.stt import transcribe

router = APIRouter(prefix="/api")


@router.get("/health")
def health():
    return {"ok": True}


@router.post("/text", response_model=Analysis)
def analyze_text(t: TextIn):
    return sessions.get(t.sid).feed(t.text)


@router.post("/chunk", response_model=ChunkOut)
async def analyze_chunk(
    sid: str = Form(...),
    lang: str = Form("en"),
    audio: UploadFile = File(...),
):
    session = sessions.get(sid)
    try:
        text = await transcribe(await audio.read(), audio.filename or "chunk.m4a", lang)
    except Exception as e:
        return {"text": "", "error": str(e), **session.feed("")}
    return {"text": text, **session.feed(text)}


@router.post("/reset")
def reset(s: SidIn):
    sessions.drop(s.sid)
    return {"ok": True}