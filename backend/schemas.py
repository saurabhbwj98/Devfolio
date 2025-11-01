from pydantic import BaseModel

class PortfolioCreate(BaseModel):
    title: str
    name: str
    bio: str
    skills: list[str] = []
    projects: list[dict] = []

class PortfolioResponse(PortfolioCreate):
    id: int
    title: str
    name: str
    bio: str
    skills: str
    class Config:
        orm_mode = True
