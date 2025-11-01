from sqlalchemy import Column, Integer, String, Text
from database import Base

class Portfolio(Base):
    __tablename__ = "portfolios"

    id = Column(Integer, primary_key=True, index=True)
    # title = Column(String(100))
    name = Column(String(100))
    email = Column(String(120))
    # bio = Column(Text)
    summary = Column(String(500))
    skills = Column(Text)
