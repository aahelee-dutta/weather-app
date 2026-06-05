from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import httpx
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://[::1]:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

API_KEY = os.getenv("OPENWEATHER_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"


@app.get("/weather/{city}")
async def get_weather(city: str):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="API key not configured")
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            BASE_URL,
            params={"q": city, "appid": API_KEY, "units": "metric"},
        )
        if resp.status_code == 404:
            raise HTTPException(status_code=404, detail="City not found")
        if resp.status_code != 200:
            raise HTTPException(status_code=resp.status_code, detail="Weather service error")
        d = resp.json()
        return {
            "city": d["name"],
            "country": d["sys"]["country"],
            "temperature": round(d["main"]["temp"], 1),
            "feels_like": round(d["main"]["feels_like"], 1),
            "humidity": d["main"]["humidity"],
            "condition": d["weather"][0]["description"].title(),
            "icon": d["weather"][0]["icon"],
        }
