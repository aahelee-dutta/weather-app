# Weather App

Search any city to get current temperature, humidity, and weather condition.

**Stack:** React + Vite (frontend) · FastAPI (backend) · OpenWeatherMap API

## Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # add your API key
uvicorn main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — the backend must be running on port 8000.
