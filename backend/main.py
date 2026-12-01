import models
from fastapi import FastAPI, HTTPException
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai



from sqlalchemy.orm import Session
from database import engine, Base, SessionLocal

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

@app.get("/")
def home():
    return {"message": "AI Sprint Planner Backend is Running!"}

@app.get("/health")
def health():
    return {
        "status": "Success",
        "project": "AI Sprint Planner"
    }

@app.post("/generate-plan")
def generate_plan(data: dict):

    db = SessionLocal()

    prompt = f"""
    You are an expert project manager.

    Project Name: {data.get('project_name')}
    Description: {data.get('description')}
    Tech Stack: {data.get('tech_stack')}

    Create a detailed project plan including:
    1. Project overview
    2. Main features
    3. Development phases
    4. Weekly tasks
    5. Estimated timeline
    """

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        generated_plan = response.text

        new_project = models.Project(
            project_name=data.get("project_name"),
            description=data.get("description"),
            tech_stack=data.get("tech_stack"),
            generated_plan=generated_plan
        )

        db.add(new_project)
        db.commit()
        db.refresh(new_project)

        return {
            "message": "Project saved successfully!",
            "project_id": new_project.id,
            "plan": generated_plan
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=502,
            detail=str(e)
        )

    finally:
        db.close()

@app.get("/projects")
def get_projects():

    db = SessionLocal()

    try:
        projects = db.query(models.Project).all()

        return [
            {
                "id": project.id,
                "project_name": project.project_name,
                "description": project.description,
                "tech_stack": project.tech_stack,
                "generated_plan": project.generated_plan,
                "created_at": project.created_at.isoformat() if project.created_at else None
            }
            for project in projects
        ]

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

    finally:
        db.close()

@app.delete("/projects/{project_id}")
def delete_project(project_id: int):

    db = SessionLocal()

    try:
        project = db.query(models.Project).filter(
            models.Project.id == project_id
        ).first()

        if not project:
            raise HTTPException(
                status_code=404,
                detail="Project not found"
            )

        db.delete(project)
        db.commit()

        return {
            "message": "Project deleted successfully!"
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        db.close()

@app.put("/projects/{project_id}")
def update_project(
    project_id: int,
    project_name: str,
    description: str,
    tech_stack: str
):
    db = SessionLocal()

    try:
        project = db.query(models.Project).filter(
            models.Project.id == project_id
        ).first()

        if not project:
            raise HTTPException(
                status_code=404,
                detail="Project not found"
            )

        project.project_name = project_name
        project.description = description
        project.tech_stack = tech_stack

        db.commit()
        db.refresh(project)

        return {
            "message": "Project updated successfully!"
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        db.close()