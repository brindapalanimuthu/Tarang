import httpx
from ..config import GROQ_API_KEY, STT_MODEL

URL = "https://api.groq.com/openai/v1/audio/transcriptions"


async def transcribe(audio: bytes, filename: str, lang: str) -> str:
    if not GROQ_API_KEY:
        raise RuntimeError("GROQ_API_KEY missing in backend/.env")
    data = {"model": STT_MODEL, "response_format": "json", "temperature": "0"}
    if lang in ("en", "hi", "ta"):
        data["language"] = lang
    async with httpx.AsyncClient(timeout=30) as client:
        r = await client.post(
            URL,
            headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
            files={"file": (filename, audio)},
            data=data,
        )
    r.raise_for_status()
    return r.json().get("text", "").strip()