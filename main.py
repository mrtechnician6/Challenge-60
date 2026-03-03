from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime

app = FastAPI()

class DailyLog(BaseModel):
    day: int
    category: str
    status: bool  # True = Completed, False = Missed
    reason: str = None

# Sample endpoint to save your progress
@app.post("/log-progress")
async def save_log(entry: DailyLog):
    # Here you would connect to MongoDB to save the reason if status is False
    print(f"Logging Day {entry.day}: {entry.category} - {entry.status}")
    return {"message": "Protocol Updated", "day": entry.day}

@app.get("/status")
def get_status():
    return {"protocol": "NIR 60", "active": True, "start_date": "2026-03-05"}
