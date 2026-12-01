from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    project_name = Column(String(255), nullable=False)

    description = Column(Text, nullable=False)

    tech_stack = Column(String(255), nullable=False)

    generated_plan = Column(Text, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())