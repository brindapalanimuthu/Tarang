from .detector import Session

_sessions: dict[str, Session] = {}


def get(sid: str) -> Session:
    return _sessions.setdefault(sid, Session())


def drop(sid: str) -> None:
    _sessions.pop(sid, None)