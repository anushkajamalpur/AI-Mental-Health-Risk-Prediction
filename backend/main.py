from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi import Depends, HTTPException
from auth import hash_password, verify_password, create_access_token
from pydantic import BaseModel
from fastapi import Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from fastapi import HTTPException
from emotion_model import analyze_emotion
from risk_logic import calculate_risk
from database import collection, users_collection
from datetime import datetime
from jose import jwt

app = FastAPI()

security = HTTPBearer()

SECRET_KEY = "mysecretkey"
ALGORITHM = "HS256"

class User(BaseModel):
    username: str
    password: str

@app.get("/")
def home():
    return {"message": "Backend is running successfully"}

@app.post("/register")
def register(user: User):
    existing_user = users_collection.find_one({"username": user.username})

    if existing_user:
        return {"message": "User already exists"}

    hashed_password = hash_password(user.password)

    users_collection.insert_one({
        "username": user.username,
        "password": hashed_password
    })

    return {"message": "User registered successfully"}

@app.post("/login")
def login(user: User):

    existing_user = users_collection.find_one({"username": user.username})

    if not existing_user:
        return {"error": "User not found"}

    if not verify_password(user.password, existing_user["password"]):
        return {"error": "Incorrect password"}

    access_token = create_access_token({"sub": user.username})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
        return username
    except:
        raise HTTPException(status_code=401, detail="Invalid or expired token")



@app.post("/analyze")
def analyze(text: str, username: str = Depends(verify_token)):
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
def get_history(username: str = Depends(verify_token)):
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