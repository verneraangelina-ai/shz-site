"""
FastAPI-бэкенд для сайта Анжелики.
Принимает заявки с формы и отправляет их в Telegram-бот.

Запуск (из папки backend):
    uvicorn main:app --reload --port 8000
"""
import os
import html

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

# Загружаем секреты из backend/.env (в git не попадает)
load_dotenv()

BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
CHAT_ID = os.getenv("TELEGRAM_CHAT_ID", "").strip()
ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if o.strip()
]

app = FastAPI(title="Anzhelika site — API заявок")

# На случай, если фронт обращается напрямую (без прокси Vite)
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Lead(BaseModel):
    """Данные заявки с формы."""
    name: str = Field(..., min_length=1, max_length=100)
    contact: str = Field(..., min_length=1, max_length=200)
    message: str = Field("", max_length=2000)


@app.get("/api/health")
async def health():
    """Проверка, что бэкенд жив и настроен."""
    return {
        "ok": True,
        "bot_configured": bool(BOT_TOKEN),
        "chat_configured": bool(CHAT_ID),
    }


@app.post("/api/lead")
async def create_lead(lead: Lead):
    """Принять заявку и отправить её в Telegram."""
    if not BOT_TOKEN or not CHAT_ID:
        raise HTTPException(
            status_code=500,
            detail="Telegram не настроен: заполни TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в backend/.env",
        )

    # Собираем сообщение (экранируем ввод, чтобы HTML-разметка не ломалась)
    text = (
        "🔔 <b>Новая заявка с сайта</b>\n\n"
        f"👤 <b>Имя:</b> {html.escape(lead.name)}\n"
        f"✉️ <b>Контакт:</b> {html.escape(lead.contact)}\n"
    )
    if lead.message.strip():
        text += f"💬 <b>Сообщение:</b>\n{html.escape(lead.message)}"

    url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
    payload = {
        "chat_id": CHAT_ID,
        "text": text,
        "parse_mode": "HTML",
        "disable_web_page_preview": True,
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.post(url, json=payload)
            data = response.json()
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=502, detail=f"Не удалось связаться с Telegram: {exc}")

    if not data.get("ok"):
        raise HTTPException(
            status_code=502,
            detail=f"Telegram отклонил запрос: {data.get('description')}",
        )

    return {"ok": True}


# ── Отдача собранного фронтенда (единый origin в продакшене) ──
# После `npm run build` рядом появляется папка dist/ — отдаём её отсюда,
# чтобы сайт и API жили на одном адресе. В разработке (dist ещё нет) блок
# просто не активируется, и работает Vite на :5173.
DIST_DIR = os.path.realpath(os.path.join(os.path.dirname(__file__), "..", "dist"))

if os.path.isdir(DIST_DIR):
    assets_dir = os.path.join(DIST_DIR, "assets")
    if os.path.isdir(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        """Отдаёт файлы сборки, а на неизвестные пути — index.html."""
        candidate = os.path.realpath(os.path.join(DIST_DIR, full_path))
        # защита от выхода за пределы dist (path traversal)
        if candidate.startswith(DIST_DIR) and os.path.isfile(candidate):
            return FileResponse(candidate)
        return FileResponse(os.path.join(DIST_DIR, "index.html"))
