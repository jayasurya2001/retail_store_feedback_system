from sqlalchemy import Column, Integer, String, DateTime
from database import Base
import datetime

class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String, index=True)
    store_location = Column(String, index=True)
    raw_text = Column(String)
    calculated_sentiment = Column(String)
    dominant_tag = Column(String)
    submission_date = Column(DateTime, default=datetime.datetime.utcnow)
    
    email = Column(String, nullable=True)
    receipt_number = Column(String, nullable=True)
    nps_score = Column(Integer, nullable=True)
    product_name = Column(String, nullable=True)
