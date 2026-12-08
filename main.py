"""
Gundu Smart Ward — Simple FastAPI backend
Run: uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pathlib import Path
from admin_auth import router as admin_router
from fastapi import Depends
from models import User
from admin_routes import router as admin_management_router
import json
import re


app = FastAPI(
    title="Gundu Smart Ward API",
    description="Demo API for Ward No. 7 citizen services assistant",
    version="1.0.0"
)
app.include_router(admin_router)
app.include_router(admin_management_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths
ROOT = Path(__file__).resolve().parent.parent
KB_JS = ROOT / "kb.js"
STATIC = ROOT


def load_kb():
    """Parse KNOWLEDGE_BASE from kb.js (simple extraction)."""
    text = KB_JS.read_text(encoding="utf-8")
    # Find the JSON-like object assigned to KNOWLEDGE_BASE
    start = text.find("const KNOWLEDGE_BASE = ")
    if start < 0:
        return {"services": []}
    start = text.find("{", start)
    # naive balanced-brace extract
    depth = 0
    end = start
    for i, ch in enumerate(text[start:], start):
        if ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                end = i + 1
                break
    raw = text[start:end]
    # Make it valid JSON: quote keys that aren't already, remove trailing commas
    # Easier: use a minimal JS-to-JSON approach via regex for our known structure
    # For reliability we re-export a pure JSON file
    json_path = Path(__file__).with_name("kb.json")
    if json_path.exists():
        return json.loads(json_path.read_text(encoding="utf-8"))
    return {"services": []}


def normalize(s: str) -> str:
    s = s.lower()
    s = re.sub(r"[^\w\u0900-\u097F\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Gundu Smart Ward API"}


@app.get("/api/services")
def list_services(lang: str = Query("en", pattern="^(en|ne)$")):
    kb = load_kb()
    out = []
    for s in kb.get("services", []):
        out.append({
            "id": s["id"],
            "category": s.get("category", "other"),
            "name": s["name"].get(lang) or s["name"].get("en"),
            "icon": s.get("icon", ""),
        })
    return {"services": out}


@app.get("/api/ask")
def ask(question: str = Query(..., min_length=1), lang: str = Query("en", pattern="^(en|ne)$")):
    kb = load_kb()
    q = normalize(question)
    best = None
    best_score = 0

    for svc in kb.get("services", []):
        score = 0
        for kw in svc.get("keywords", []):
            k = normalize(kw)
            if k and k in q:
                score += len(k) + (3 if " " in k else 1)
        name_en = normalize(svc["name"].get("en", ""))
        name_ne = normalize(svc["name"].get("ne", ""))
        if name_en and name_en in q:
            score += 12
        if name_ne and name_ne in q:
            score += 12
        if score > best_score:
            best_score = score
            best = svc

    if not best or best_score < 2:
        msg = (
            "माफ गर्नुहोस्, यो जानकारी ज्ञानकोषमा छैन। वडा कार्यालय ०१-५०९०१५५ मा सम्पर्क गर्नुहोस्।"
            if lang == "ne"
            else "Sorry, this information is not in the knowledge base. Please call the ward office at 01-5090155."
        )
        return {"matched": False, "answer": msg}

    sec = best["sections"].get(lang) or best["sections"].get("en", {})
    return {
        "matched": True,
        "service_id": best["id"],
        "service_name": best["name"].get(lang) or best["name"].get("en"),
        "icon": best.get("icon"),
        "sections": sec,
        "checklist": (best.get("checklist") or {}).get(lang, []),
        "source": best.get("source", ""),
        "fee": sec.get("fee", ""),
    }


@app.get("/api/service/{service_id}")
def get_service(service_id: str, lang: str = Query("en", pattern="^(en|ne)$")):
    kb = load_kb()
    for svc in kb.get("services", []):
        if svc["id"] == service_id:
            sec = svc["sections"].get(lang) or svc["sections"].get("en", {})
            return {
                "id": svc["id"],
                "name": svc["name"].get(lang) or svc["name"].get("en"),
                "icon": svc.get("icon"),
                "category": svc.get("category"),
                "sections": sec,
                "checklist": (svc.get("checklist") or {}).get(lang, []),
                "source": svc.get("source", ""),
            }
    return {"error": "Service not found"}


# Serve frontend (optional)
@app.get("/")
def index():
    index_file = STATIC / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    return {"message": "Gundu Smart Ward API. See /docs"}

from admin_auth import require_super_admin, require_sub_admin


@app.get("/admin/super-dashboard")
def super_admin_dashboard(
    current_user: User = Depends(require_super_admin)
):
    return {
        "message": "Welcome Municipality Super Admin!",
        "role": current_user.role
    }


@app.get("/admin/ward-dashboard")
def ward_admin_dashboard(
    current_user: User = Depends(require_sub_admin)
):
    return {
        "message": "Welcome Ward Sub Admin!",
        "role": current_user.role,
        "ward_id": current_user.ward_id
    }
