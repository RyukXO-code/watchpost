from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from contextlib import asynccontextmanager
from app.models import EndpointCreate
from app import monitor
import asyncio

scheduler = AsyncIOScheduler()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start the scheduler when server boots
    scheduler.start()
    yield
    # Shutdown cleanly
    scheduler.shutdown()

app = FastAPI(
    title="Watchpost API",
    description="Open source API monitoring tool — built by Sagnik Chakraborty",
    version="0.1.0",
    lifespan=lifespan,
    contact={
        "name": "Sagnik Chakraborty",
        "url": "https://github.com/RyukXO-code",
    },
    license_info={
        "name": "MIT License",
    }
)

# Allow the React frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "status": "Watchpost is running 🟢",
        "author": "Sagnik Chakraborty",
        "github": "https://github.com/RyukXO-code",
        "linkedin": "https://www.linkedin.com/in/sagnik-chakraborty-a56813338/",
        "version": "0.1.0"
    }

@app.get("/endpoints")
async def list_endpoints():
    return list(monitor.endpoints.values())

@app.post("/endpoints")
async def add_endpoint(data: EndpointCreate):
    ep = monitor.add_endpoint(data)

    # Schedule automatic checks for this endpoint
    scheduler.add_job(
        monitor.run_check,
        "interval",
        seconds=ep.interval,
        args=[ep.id],
        id=ep.id,
        replace_existing=True
    )

    # Run first check immediately
    asyncio.create_task(monitor.run_check(ep.id))
    return ep

@app.delete("/endpoints/{endpoint_id}")
async def delete_endpoint(endpoint_id: str):
    # Remove from scheduler too
    if scheduler.get_job(endpoint_id):
        scheduler.remove_job(endpoint_id)

    if not monitor.delete_endpoint(endpoint_id):
        raise HTTPException(status_code=404, detail="Endpoint not found")
    return {"deleted": endpoint_id}

@app.post("/endpoints/{endpoint_id}/check")
async def check_now(endpoint_id: str):
    if endpoint_id not in monitor.endpoints:
        raise HTTPException(status_code=404, detail="Endpoint not found")
    await monitor.run_check(endpoint_id)
    return monitor.endpoints[endpoint_id]