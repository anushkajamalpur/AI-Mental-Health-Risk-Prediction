from pymongo import MongoClient

# Connect to local MongoDB
client = MongoClient("mongodb://localhost:27017/")

db = client["mental_health_db"]
collection = db["journals"]

users_collection = db["users"]