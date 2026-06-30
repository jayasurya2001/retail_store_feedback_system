import asyncio
import random
from fastapi import FastAPI, Depends, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from collections import Counter
import datetime

from database import SessionLocal, init_db
from models import Feedback
from sentiment_engine import analyze_text

app = FastAPI(title="Retail Feedback Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception:
                pass

manager = ConnectionManager()

async def generate_feedback_cron():
    while True:
        await asyncio.sleep(120)  # Every 2 minutes
        
        templates = [
            "The {feature} was absolutely {pos_adj}!",
            "I had a {neg_adj} time because of the {feature}.",
            "My experience with the {feature} was just {neu_adj}.",
            "Loved the new {product}. So {pos_adj}.",
            "The {feature} took forever. Very {neg_adj} queue.",
            "Can't complain, the {feature} was {neu_adj}."
        ]
        
        features = ["staff", "service", "genius bar", "checkout line", "store ambiance", "product availability"]
        products = ["iphone", "mac", "shoes", "watch", "sneakers"]
        pos_adjs = ["amazing", "excellent", "great", "helpful", "genius"]
        neg_adjs = ["terrible", "slow", "delayed", "frustrating", "bad"]
        neu_adjs = ["okay", "fine", "average", "standard"]
        
        template = random.choice(templates)
        raw_text = template.format(
            feature=random.choice(features),
            product=random.choice(products),
            pos_adj=random.choice(pos_adjs),
            neg_adj=random.choice(neg_adjs),
            neu_adj=random.choice(neu_adjs)
        )
        
        location = random.choice(["Nike, Bangalore", "Nike, Mumbai", "Nike, Delhi"])
        first_names = ["Sarah", "Michael", "Emma", "James", "Olivia", "William", "Sophia", "Alexander", "Isabella", "Daniel", "Emily", "Matthew", "Mia", "Joseph", "Charlotte", "David"]
        last_names = ["Connor", "Scott", "Halpert", "Blunt", "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez"]
        first = random.choice(first_names)
        last = random.choice(last_names)
        name = f"{first} {last}"
        
        email = f"{first.lower()}.{last.lower()}@gmail.com"
        receipt = f"NK-{random.randint(10000, 99999)}"
        product_name = random.choice(["Air Max", "Dri-FIT T-Shirt", "Jordan 1", "React Running Shoes", "Air Force 1", "None"])
        if product_name == "None":
            product_name = None
        
        db = SessionLocal()
        sentiment, tag = analyze_text(raw_text)
        
        nps = random.randint(8, 10) if sentiment == 'POSITIVE' else random.randint(1, 4) if sentiment == 'NEGATIVE' else random.randint(5, 7)
        
        new_feedback = Feedback(
            customer_name=name,
            store_location=location,
            raw_text=raw_text,
            calculated_sentiment=sentiment,
            dominant_tag=tag,
            submission_date=datetime.datetime.utcnow(),
            email=email,
            receipt_number=receipt,
            nps_score=nps,
            product_name=product_name
        )
        
        db.add(new_feedback)
        db.commit()
        db.refresh(new_feedback)
        db.close()
        
        feedback_dict = {
            "id": new_feedback.id,
            "customer_name": new_feedback.customer_name,
            "store_location": new_feedback.store_location,
            "raw_text": new_feedback.raw_text,
            "calculated_sentiment": new_feedback.calculated_sentiment,
            "dominant_tag": new_feedback.dominant_tag,
            "submission_date": new_feedback.submission_date.isoformat(),
            "email": new_feedback.email,
            "receipt_number": new_feedback.receipt_number,
            "nps_score": new_feedback.nps_score,
            "product_name": new_feedback.product_name
        }
        
        await manager.broadcast({"type": "new_feedback", "data": feedback_dict})

@app.on_event("startup")
async def startup_event():
    init_db()
    asyncio.create_task(generate_feedback_cron())

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class LoginRequest(BaseModel):
    username: str
    password: str

@app.post("/api/login")
def login(creds: LoginRequest):
    if creds.username == "admin" and creds.password == "admin@123":
        return {"status": "success", "token": "dummy-token-123"}
    return {"status": "error", "message": "Invalid credentials"}

class FeedbackSubmit(BaseModel):
    customer_name: str
    store_location: str
    raw_text: str
    email: Optional[str] = None
    receipt_number: Optional[str] = None
    product_name: Optional[str] = None

@app.get("/api/feedback")
def get_all_feedback(db: Session = Depends(get_db)):
    return db.query(Feedback).order_by(Feedback.submission_date.desc()).all()

@app.post("/api/feedback/submit")
async def submit_feedback(data: FeedbackSubmit, db: Session = Depends(get_db)):
    sentiment, tag = analyze_text(data.raw_text)
    nps = random.randint(8, 10) if sentiment == 'POSITIVE' else random.randint(1, 4) if sentiment == 'NEGATIVE' else random.randint(5, 7)
    
    new_feedback = Feedback(
        customer_name=data.customer_name,
        store_location=data.store_location,
        raw_text=data.raw_text,
        calculated_sentiment=sentiment,
        dominant_tag=tag,
        email=data.email,
        receipt_number=data.receipt_number,
        product_name=data.product_name,
        nps_score=nps
    )
    
    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)
    
    feedback_dict = {
        "id": new_feedback.id,
        "customer_name": new_feedback.customer_name,
        "store_location": new_feedback.store_location,
        "raw_text": new_feedback.raw_text,
        "calculated_sentiment": new_feedback.calculated_sentiment,
        "dominant_tag": new_feedback.dominant_tag,
        "submission_date": new_feedback.submission_date.isoformat(),
        "email": new_feedback.email,
        "receipt_number": new_feedback.receipt_number,
        "nps_score": new_feedback.nps_score,
        "product_name": new_feedback.product_name
    }
    
    await manager.broadcast({"type": "new_feedback", "data": feedback_dict})
    
    return new_feedback

@app.get("/api/admin/analytics")
def get_analytics(db: Session = Depends(get_db)):
    feedbacks = db.query(Feedback).all()
    
    total = len(feedbacks)
    if total == 0:
        return {
            "positive_count": 0,
            "negative_count": 0,
            "neutral_count": 0,
            "positive_percentage": 0,
            "top_complaint_tag": "None",
            "location_performance": {},
            "tag_distribution": []
        }
        
    pos_count = sum(1 for f in feedbacks if f.calculated_sentiment == "POSITIVE")
    neg_count = sum(1 for f in feedbacks if f.calculated_sentiment == "NEGATIVE")
    neu_count = sum(1 for f in feedbacks if f.calculated_sentiment == "NEUTRAL")
    
    negative_tags = [f.dominant_tag for f in feedbacks if f.calculated_sentiment == "NEGATIVE"]
    top_complaint_tag = "None"
    if negative_tags:
        top_complaint_tag = Counter(negative_tags).most_common(1)[0][0]
        
    locations = {}
    for f in feedbacks:
        loc = f.store_location
        if loc not in locations:
            locations[loc] = {"total": 0, "positive": 0, "negative": 0, "neutral": 0, "score": 0}
        locations[loc]["total"] += 1
        if f.calculated_sentiment == "POSITIVE":
            locations[loc]["positive"] += 1
        elif f.calculated_sentiment == "NEGATIVE":
            locations[loc]["negative"] += 1
        elif f.calculated_sentiment == "NEUTRAL":
            locations[loc]["neutral"] += 1
            
    for loc, stats in locations.items():
        stats["score"] = round((stats["positive"] / stats["total"]) * 100, 2)
        
    tag_counts = Counter([f.dominant_tag for f in feedbacks if f.dominant_tag])
    tag_distribution = [{"name": k, "value": v} for k, v in tag_counts.items()]
    
    return {
        "positive_count": pos_count,
        "negative_count": neg_count,
        "neutral_count": neu_count,
        "positive_percentage": round((pos_count / total) * 100, 2),
        "top_complaint_tag": top_complaint_tag,
        "location_performance": locations,
        "tag_distribution": tag_distribution
    }

@app.websocket("/api/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
