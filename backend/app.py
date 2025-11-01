from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import init_db, get_db
from models import Portfolio
from pydantic import BaseModel, Field
from typing import List
import json
from uuid import uuid4
from pathlib import Path

# -------------------------------------------------------------------
# Config
# -------------------------------------------------------------------
DATA_FILE = Path(__file__).parent / "templates.json"
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

# -------------------------------------------------------------------
# App initialization
# -------------------------------------------------------------------
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------------------
# Schemas (Pydantic v2 compatible)
# -------------------------------------------------------------------
class PortfolioCreate(BaseModel):
    title: str
    name: str
    bio: str
    skills: List[str] = Field(default_factory=list)

class PortfolioResponse(PortfolioCreate):
    id: int

    class Config:
        from_attributes = True   # ✅ instead of orm_mode=True (Pydantic v2 change)


# -------------------------------------------------------------------
# JSON Template Helpers
# -------------------------------------------------------------------
def _read_data():
    if not DATA_FILE.exists():
        return []
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except json.JSONDecodeError:
        return []

def _write_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


# -------------------------------------------------------------------
# Initialize DB
# -------------------------------------------------------------------
init_db()


# -------------------------------------------------------------------
# API Routes
# -------------------------------------------------------------------
@app.post("/api/save")
async def save_portfolio(request: Request, db: Session = Depends(get_db)):
    data = await request.json()
    skills = data.get("skills", [])
    if isinstance(skills, str):
        skills = [s.strip() for s in skills.split(",")]
    skills_str = ",".join(skills)

    portfolio = Portfolio(
        name=data.get("name"),
        email=data.get("email", "example@email.com"),
        summary=data.get("bio", ""),
        skills=skills_str,
    )

    db.add(portfolio)
    db.commit()
    db.refresh(portfolio)

    print("✅ Saved portfolio:", portfolio.name)
    return {"status": "ok", "id": portfolio.id}




@app.get("/api/portfolio", response_model=List[PortfolioResponse])
def get_all_portfolios(db: Session = Depends(get_db)):
    portfolios = db.query(Portfolio).all()
    for p in portfolios:
        p.skills = p.skills.split(",") if p.skills else []
    return portfolios


@app.get("/templates")
async def list_templates():
    return _read_data()


@app.get("/templates/{template_id}")
async def get_template(template_id: str):
    data = _read_data()
    for t in data:
        if t.get("id") == template_id:
            return t
    raise HTTPException(status_code=404, detail="Template not found")


@app.post("/templates")
async def save_template(p: PortfolioCreate):
    data = _read_data()
    rec = p.model_dump()
    rec["id"] = str(uuid4())
    data.append(rec)
    _write_data(data)
    return {"status": "ok", "id": rec["id"]}


@app.delete("/templates/{template_id}")
async def delete_template(template_id: str):
    data = _read_data()
    new = [r for r in data if r.get("id") != template_id]
    if len(new) == len(data):
        raise HTTPException(status_code=404, detail="Template not found")
    _write_data(new)
    return {"status": "deleted"}


@app.get("/")
async def root():
    return {"message": "🚀 DevFolio API is running! Visit /docs for API documentation."}
