import sqlite3
import time

max_retries = 5
for i in range(max_retries):
    try:
        conn = sqlite3.connect('retail_feedback.db')
        conn.execute("ALTER TABLE feedback ADD COLUMN email VARCHAR")
        conn.execute("ALTER TABLE feedback ADD COLUMN receipt_number VARCHAR")
        conn.execute("ALTER TABLE feedback ADD COLUMN nps_score INTEGER")
        conn.execute("ALTER TABLE feedback ADD COLUMN product_name VARCHAR")
        conn.commit()
        conn.close()
        print("Success")
        break
    except Exception as e:
        print(f"Attempt {i+1} failed: {e}")
        time.sleep(1)
