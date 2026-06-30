from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
import datetime

SQLALCHEMY_DATABASE_URL = "sqlite:///./retail_feedback.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def init_db():
    from models import Feedback
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    if db.query(Feedback).count() == 0:
        # Seed 25 entries
        seed_data = [
            ("The genius staff was helpful but the wait-time was too long", "NEUTRAL", "Wait-Time", "Nike, Bangalore"),
            ("Excellent product, the new iphone is great!", "POSITIVE", "Product", "Nike, Mumbai"),
            ("Slow service and delayed queue. Staff was bad.", "NEGATIVE", "Wait-Time", "Nike, Delhi"),
            ("The watch is fine, but average experience.", "NEUTRAL", "Product", "Nike, Bangalore"),
            ("Helpful genius at the counter. Quick service.", "POSITIVE", "Staff", "Nike, Mumbai"),
            ("Queue was too slow. Terrible.", "NEGATIVE", "Wait-Time", "Nike, Delhi"),
            ("Great mac. I love it.", "POSITIVE", "Product", "Nike, Bangalore"),
            ("Okay service.", "NEUTRAL", "General", "Nike, Mumbai"),
            ("The ipad is excellent.", "POSITIVE", "Product", "Nike, Delhi"),
            ("Wait time is too slow.", "NEGATIVE", "Wait-Time", "Nike, Bangalore"),
            ("Genius bar is helpful.", "POSITIVE", "Staff", "Nike, Mumbai"),
            ("Fine product.", "NEUTRAL", "General", "Nike, Delhi"),
            ("Delayed queue for buying shoes.", "NEGATIVE", "Wait-Time", "Nike, Bangalore"),
            ("Great staff and great service.", "POSITIVE", "Staff", "Nike, Mumbai"),
            ("I had an average experience at the store.", "NEUTRAL", "General", "Nike, Delhi"),
            ("Helpful staff.", "POSITIVE", "Staff", "Nike, Bangalore"),
            ("Slow service.", "NEGATIVE", "General", "Nike, Mumbai"),
            ("The new shoes are excellent.", "POSITIVE", "Product", "Nike, Delhi"),
            ("The queue was delayed.", "NEGATIVE", "Wait-Time", "Nike, Bangalore"),
            ("Genius staff.", "POSITIVE", "Staff", "Nike, Mumbai"),
            ("Fine service.", "NEUTRAL", "General", "Nike, Delhi"),
            ("Great watch.", "POSITIVE", "Product", "Nike, Bangalore"),
            ("The wait was slow.", "NEGATIVE", "Wait-Time", "Nike, Mumbai"),
            ("Helpful experience.", "POSITIVE", "General", "Nike, Delhi"),
            ("Excellent mac.", "POSITIVE", "Product", "Nike, Bangalore")
        ]
        
        sample_entries = [
            Feedback(
                customer_name=f"Customer {i+1}", 
                store_location=loc, 
                raw_text=text, 
                calculated_sentiment=sent, 
                dominant_tag=tag,
                submission_date=datetime.datetime.utcnow() - datetime.timedelta(hours=25-i)
            )
            for i, (text, sent, tag, loc) in enumerate(seed_data)
        ]
        
        db.bulk_save_objects(sample_entries)
        db.commit()
    db.close()
