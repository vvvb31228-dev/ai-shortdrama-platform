import asyncio
import json
import os
import uuid
from pathlib import Path
from typing import Any, Dict, Optional

from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, BackgroundTasks, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse, FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from pipelines.idea2video import Idea2VideoPipeline
from pipelines.script2video import Script2VideoPipeline
from agents.character_extractor import CharacterExtractor

# ---------------------------------------------------------------------------
# App setup
# ---------------------------------------------------------------------------
app = FastAPI(title="AI Short Drama Platform API", version="2.0.0")
# Configure JSON to support Chinese characters
from fastapi.responses import JSONResponse as FastAPIJSONResponse
import json as stdjson

class CustomJSONResponse(FastAPIJSONResponse):
    def render(self, content):
        return stdjson.dumps(content, ensure_ascii=False).encode('utf-8')

app.default_response_class = CustomJSONResponse

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OUTPUTS_DIR = Path("outputs")
OUTPUTS_DIR.mkdir(exist_ok=True)

STATIC_DIR = Path("static")
STATIC_DIR.mkdir(exist_ok=True)

app.mount("/outputs", StaticFiles(directory="outputs"), name="outputs")
app.mount("/static", StaticFiles(directory="static"), name="static")

# ---------------------------------------------------------------------------
# In-memory stores
# ---------------------------------------------------------------------------
jobs: Dict[str, Dict[str, Any]] = {}
projects: Dict[str, Dict[str, Any]] = {}

# ---------------------------------------------------------------------------
# Request schemas
# ---------------------------------------------------------------------------
class GenerateRequest(BaseModel):
    idea: str
    user_requirement: str = ""
    style: str = "Cinematic"
    mode: str = "idea2video"
    script: str = ""

class ProjectCreate(BaseModel):
    title: str
    idea: str
    genre: str = "鍓ф儏"
    tone: str = ""

class CharacterData(BaseModel):
    project_id: str
    name: str
    age: Optional[int] = None
    gender: str = ""
    appearance: str = ""
    personality: str = ""
    backstory: str = ""

class SceneData(BaseModel):
    project_id: str
    idx: int
    title: str
    location: str
    time_of_day: str = "鐧藉ぉ"
    description: str = ""
    characters: list = []

class StoryboardData(BaseModel):
    project_id: str
    scene_id: str
    idx: int
    visual_desc: str
    motion_desc: str = ""
    audio_desc: str = ""

# ---------------------------------------------------------------------------
# Helper functions
# ---------------------------------------------------------------------------
async def emit_event(job_id: str, event: dict):
    """Add event to job queue for SSE streaming."""
    if job_id in jobs and "queue" in jobs[job_id]:
        await jobs[job_id]["queue"].put(event)

async def run_pipeline(
    job_id: str,
    idea: str,
    user_requirement: str,
    style: str,
    mode: str,
    script: str,
):
    """Run the AI pipeline in background."""
    try:
        api_key = os.environ.get("MUAPI_KEY", "")
        if mode == "script2video" and script:
            pipeline = Script2VideoPipeline(api_key=api_key)
            final_video = await pipeline.run(
                script=script,
                characters=[],
                user_requirement=user_requirement,
                style=style,
                working_dir=str(OUTPUTS_DIR / job_id),
                progress_callback=lambda stage, msg, prog: emit_event(
                    job_id, {"stage": stage, "message": msg, "progress": prog}
                ),
            )
        else:
            pipeline = Idea2VideoPipeline(api_key=api_key)
            final_video = await pipeline.run(
                idea=idea,
                user_requirement=user_requirement,
                style=style,
                job_id=job_id,
                progress_callback=lambda stage, msg, prog: emit_event(
                    job_id, {"stage": stage, "message": msg, "progress": prog}
                ),
            )

        jobs[job_id]["status"] = "completed"
        jobs[job_id]["video_url"] = f"/outputs/{job_id}/{Path(final_video).name}"
        jobs[job_id]["progress"] = 100
        await emit_event(job_id, {
            "stage": "done",
            "message": "馃帀 Video generated successfully!",
            "progress": 100,
            "video_url": jobs[job_id]["video_url"]
        })
    except Exception as e:
        jobs[job_id]["status"] = "failed"
        jobs[job_id]["error"] = str(e)
        await emit_event(job_id, {
            "stage": "error",
            "message": f"Error: {str(e)}",
            "progress": jobs[job_id].get("progress", 0)
        })

# ---------------------------------------------------------------------------
# Core API endpoints
# ---------------------------------------------------------------------------

@app.get("/")
async def root():
    return {
        "name": "AI Short Drama Platform",
        "version": "2.0.0",
        "endpoints": {
            "generate": "/api/generate",
            "jobs": "/api/jobs/{job_id}",
            "sse": "/api/jobs/{job_id}/stream",
            "projects": "/api/projects",
            "characters": "/api/characters",
            "scenes": "/api/scenes",
            "storyboard": "/api/storyboard",
            "character_views": "/api/character-views/generate",
            "smart_edit": "/api/smart-edit"
        }
    }

# --- Generation Pipeline ---
@app.post("/api/generate")
async def start_generation(req: GenerateRequest):
    job_id = str(uuid.uuid4())
    jobs[job_id] = {
        "status": "running",
        "events": [],
        "video_url": None,
        "error": None,
        "progress": 0,
        "current_message": "Starting...",
        "current_stage": "init",
        "logs": [
            {"stage": "init", "message": "Starting generation...", "progress": 0, "timestamp": ""}
        ],
        "queue": asyncio.Queue(),
    }

    asyncio.create_task(
        run_pipeline(job_id, req.idea, req.user_requirement, req.style, req.mode, req.script)
    )

    return JSONResponse({"job_id": job_id, "status": "running"})

@app.get("/api/jobs/{job_id}")
async def get_job_status(job_id: str):
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    job = jobs[job_id].copy()
    job.pop("queue", None)
    return job

@app.get("/api/jobs/{job_id}/stream")
async def stream_job(job_id: str):
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")

    async def event_generator():
        queue = jobs[job_id]["queue"]
        last_status = jobs[job_id]
        yield f"data: {json.dumps(last_status, ensure_ascii=False)}\n\n"
        while True:
            try:
                event = await asyncio.wait_for(queue.get(), timeout=30)
                if event.get("type") == "status_update":
                    jobs[job_id].update(event.get("data", {}))
                else:
                    jobs[job_id]["events"].append(event)
                    jobs[job_id]["progress"] = event.get("progress", jobs[job_id]["progress"])
                    jobs[job_id]["current_message"] = event.get("message", "")
                    jobs[job_id]["current_stage"] = event.get("stage", "")
                    if "video_url" in event:
                        jobs[job_id]["video_url"] = event["video_url"]
                    if "error" in event:
                        jobs[job_id]["error"] = event["error"]
                    jobs[job_id]["logs"].append({
                        "stage": event.get("stage", ""),
                        "message": event.get("message", ""),
                        "progress": event.get("progress", 0),
                        "timestamp": ""
                    })
                yield f"data: {json.dumps(jobs[job_id], ensure_ascii=False)}\n\n"
                if jobs[job_id]["status"] in ("completed", "failed"):
                    # Keep sending final state, then close
                    yield f"data: {json.dumps(jobs[job_id], ensure_ascii=False)}\n\n"
                    break
            except asyncio.TimeoutError:
                yield f"data: {json.dumps(jobs[job_id], ensure_ascii=False)}\n\n"
                if jobs[job_id]["status"] in ("completed", "failed"):
                    break

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        }
    )

# --- Project Management ---
@app.post("/api/projects")
async def create_project(data: ProjectCreate):
    project_id = str(uuid.uuid4())
    projects[project_id] = {
        "id": project_id,
        "title": data.title,
        "idea": data.idea,
        "genre": data.genre,
        "tone": data.tone,
        "characters": [],
        "scenes": [],
        "storyboard": [],
        "status": "draft",
        "created_at": "",
        "updated_at": "",
        "final_video_url": None
    }
    return projects[project_id]

@app.get("/api/projects")
async def list_projects():
    return list(projects.values())

@app.get("/api/projects/{project_id}")
async def get_project(project_id: str):
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    return projects[project_id]

@app.delete("/api/projects/{project_id}")
async def delete_project(project_id: str):
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    del projects[project_id]
    return {"status": "deleted"}

# --- Character Management ---
@app.post("/api/characters")
async def add_character(data: CharacterData):
    if data.project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    char_id = str(uuid.uuid4())
    char = {
        "id": char_id,
        "name": data.name,
        "age": data.age,
        "gender": data.gender,
        "appearance": data.appearance,
        "personality": data.personality,
        "backstory": data.backstory,
        "portrait_url": None,
        "front_view_url": None,
        "side_view_url": None,
        "back_view_url": None,
        "voice_url": None,
        "voice_type": None
    }
    projects[data.project_id]["characters"].append(char)
    return char

@app.put("/api/characters/{char_id}")
async def update_character(char_id: str, data: CharacterData):
    if data.project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    chars = projects[data.project_id]["characters"]
    for i, c in enumerate(chars):
        if c["id"] == char_id:
            chars[i].update({
                "name": data.name,
                "age": data.age,
                "gender": data.gender,
                "appearance": data.appearance,
                "personality": data.personality,
                "backstory": data.backstory,
            })
            return chars[i]
    raise HTTPException(status_code=404, detail="Character not found")

@app.delete("/api/characters/{project_id}/{char_id}")
async def delete_character(project_id: str, char_id: str):
    if project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    projects[project_id]["characters"] = [
        c for c in projects[project_id]["characters"] if c["id"] != char_id
    ]
    return {"status": "deleted"}

# --- Scene Management ---
@app.post("/api/scenes")
async def add_scene(data: SceneData):
    if data.project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    scene_id = str(uuid.uuid4())
    scene = {
        "id": scene_id,
        "idx": data.idx,
        "title": data.title,
        "location": data.location,
        "time_of_day": data.time_of_day,
        "description": data.description,
        "characters": data.characters,
        "storyboard_shots": []
    }
    projects[data.project_id]["scenes"].append(scene)
    return scene

# --- Storyboard Management ---
@app.post("/api/storyboard")
async def add_storyboard_shot(data: StoryboardData):
    if data.project_id not in projects:
        raise HTTPException(status_code=404, detail="Project not found")
    project = projects[data.project_id]
    for scene in project["scenes"]:
        if scene["id"] == data.scene_id:
            shot = {
                "idx": data.idx,
                "scene_id": data.scene_id,
                "visual_desc": data.visual_desc,
                "motion_desc": data.motion_desc,
                "audio_desc": data.audio_desc,
                "first_frame_url": None,
                "video_url": None,
                "status": "pending"
            }
            scene["storyboard_shots"].append(shot)
            project["storyboard"].append(shot)
            return shot
    raise HTTPException(status_code=404, detail="Scene not found")

# --- Character 3-View Generation ---
@app.post("/api/character-views/generate")
async def generate_character_views(data: dict):
    """
    Generate front/side/back views for a character.
    In production, this calls an image generation API.
    Returns placeholder URLs for now.
    """
    char_id = data.get("character_id", "")
    project_id = data.get("project_id", "")
    appearance = data.get("appearance", "a person")

    # Find the character
    if project_id in projects:
        for char in projects[project_id]["characters"]:
            if char["id"] == char_id:
                # Generate prompt for each view
                views = {
                    "front_view_url": f"/static/placeholder_front_{char_id}.png",
                    "side_view_url": f"/static/placeholder_side_{char_id}.png",
                    "back_view_url": f"/static/placeholder_back_{char_id}.png"
                }
                char.update(views)
                return views

    raise HTTPException(status_code=404, detail="Character not found")

# --- Smart Editing ---
@app.post("/api/smart-edit")
async def smart_edit(data: dict):
    """
    Smart video editing: trim, combine scenes, add transitions.
    Returns the edited video URL.
    """
    project_id = data.get("project_id", "")
    video_urls = data.get("video_urls", [])
    transitions = data.get("transitions", "crossfade")

    if not video_urls:
        raise HTTPException(status_code=400, detail="No videos to edit")

    # In production, use FFmpeg to concatenate videos with transitions
    edited_video_id = str(uuid.uuid4())
    edited_url = f"/outputs/edited_{edited_video_id}.mp4"

    return {
        "edited_video_url": edited_url,
        "transitions": transitions,
        "clip_count": len(video_urls)
    }

# --- File Upload ---
@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = STATIC_DIR / file.filename
    content = await file.read()
    with open(file_path, "wb") as f:
        f.write(content)
    return {
        "filename": file.filename,
        "url": f"/static/{file.filename}",
        "size": len(content)
    }

# --- Health Check ---
@app.get("/api/health")
async def health():
    return {"status": "ok", "version": "2.0.0"}

# ---------------------------------------------------------------------------
# Main entry
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

