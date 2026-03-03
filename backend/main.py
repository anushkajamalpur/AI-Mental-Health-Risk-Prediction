

from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from emotion_model import analyze_emotion
from risk_logic import calculate_risk
from database import collection
from datetime import datetime

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Backend is running successfully"}

@app.post("/analyze")
def analyze(text: str):
    emotions = analyze_emotion(text)
    risk_data = calculate_risk(emotions)

    data = {
        "text": text,
        "emotions": emotions,
        "analysis": risk_data,
        "created_at": datetime.utcnow()
    }

    result = collection.insert_one(data)
    data["_id"] = str(result.inserted_id)

    # 🔴 Check last 3 entries
    recent = list(collection.find().sort("created_at", -1).limit(3))

    high_count = sum(
        1 for r in recent
        if r["analysis"]["risk_level"] == "HIGH"
    )

    if high_count >= 3:
        alert = "Repeated HIGH risk detected. Consider professional help."
    else:
        alert = "Normal monitoring."

    data["alert"] = alert

    return data


@app.get("/history")
def get_history():
    records = list(collection.find().sort("created_at", -1))

    # Convert ObjectId to string
    for record in records:
        record["_id"] = str(record["_id"])

    return records




app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)