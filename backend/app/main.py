from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import calls, results

app = FastAPI(title="Tarang")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
app.include_router(calls.router)
app.include_router(results.router)