# Automated Digital Feedback System and Sentiment Analysis Framework

A production-ready Enterprise Retail Analytics Dashboard built for an **Nike Retail Store** environment. This system parses raw text from customer feedback, automatically computes sentiment using mathematical polarity scores, maps feedback into actionable tags, and streams the results in real-time to a dark-mode React dashboard.

## 🚀 Features

* **Real-time Analytics:** Uses WebSockets to instantly stream new customer feedback from the backend to the frontend without a page refresh.
* **VaderSentiment NLP Engine:** Programmatically calculates Positive, Negative, or Neutral compound polarity scores for every piece of feedback.
* **Automated Data Generation:** Features an asynchronous background cron job that automatically generates diverse, realistic customer feedback (including realistic names, emails, and transaction IDs) every 2 minutes.
* **Enterprise Dashboard Layout:** Built with React, TailwindCSS, and Recharts. Includes:
  * Top-level metric scorecards.
  * Real-time Pie and Grouped Bar charts breaking down store performance by location and operational bottlenecks (Wait-Time, Staff, Product).
  * A capped real-time streaming telemetry grid.
* **Review Database & Advanced Filtering:** A dedicated page to view the entire historical log with dynamic filtering by Sentiment, Location, Tag, and Chronological sort order.
* **Simulated CRM Integration:** Click on any streaming review to open an interactive modal with full customer details, including an action to "Assign Ticket to CRM".

## 🛠️ Technology Stack

**Backend:**
* **FastAPI:** High-performance async Python web framework.
* **SQLAlchemy & SQLite:** For robust Object-Relational Mapping (ORM) and local database storage.
* **VaderSentiment:** For natural language processing and sentiment analysis.
* **WebSockets:** To push real-time event updates to connected clients.

**Frontend:**
* **React & Vite:** Fast, modern frontend framework and build tool.
* **TailwindCSS:** For crafting the deep multi-color gradient, glassmorphic "Enterprise Dark Mode" UI.
* **React Router v6:** For seamless multi-page navigation (Sidebar layout).
* **Recharts:** For dynamic, animated data visualizations.
* **Lucide React & React-Hot-Toast:** For premium iconography and smooth pop-up notification toasts.

---

## 💻 How to Run Locally

Because this project is completely decoupled, you will need to run the backend API and the frontend UI in two separate terminal windows.

### 1. Start the FastAPI Backend
Open your first terminal and navigate to the backend folder:
```bash
cd backend
```
Install the Python dependencies:
```bash
pip install -r requirements.txt
```
Start the server:
```bash
uvicorn app:app --reload
```
*(The backend runs on `http://localhost:8000`. The automated cron job will immediately begin creating fake feedback data and storing it in the SQLite database).*

### 2. Start the React Frontend
Open your second terminal and navigate to the frontend folder:
```bash
cd frontend
```
Install the Node dependencies:
```bash
npm install
```
Start the development server:
```bash
npm run dev
```
*(The frontend will typically run on `http://localhost:5173`. Open this URL in your browser).*

---

## 🔐 Default Admin Access
When you open the frontend, you will be greeted by a secure lock screen. Use the following credentials to access the analytics hub:

* **Username:** `admin`
* **Password:** `admin@123`

---

## 📚 Project Structure
```text
/apple-retail-feedback-system
  ├── /backend
  │     ├── app.py              # FastAPI main server, WebSockets & Cron logic
  │     ├── database.py         # SQLite connection & session manager
  │     ├── models.py           # SQLAlchemy database entities (ORM)
  │     ├── sentiment_engine.py # VaderSentiment NLP wrapper
  │     └── requirements.txt    # Python dependencies
  └── /frontend
        ├── /src
        │    ├── App.jsx        # Main React Router setup
        │    ├── components/    # Reusable UI widgets (Sidebar, Charts, Modals)
        │    └── services/      # API communication logic
        ├── index.css           # Tailwind injection
        └── package.json        # Node dependencies
```
