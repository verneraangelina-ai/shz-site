"""
Помощник: узнать свой TELEGRAM_CHAT_ID.

1. Напиши что-нибудь своему боту в Telegram (нажми Start / отправь сообщение).
2. Запусти:  python get_chat_id.py
3. Скопируй найденный chat_id в backend/.env

Скрипт читает токен из backend/.env (TELEGRAM_BOT_TOKEN).
"""
import os

import httpx
from dotenv import load_dotenv

load_dotenv()

token = os.getenv("TELEGRAM_BOT_TOKEN", "").strip()
if not token:
    raise SystemExit("Не задан TELEGRAM_BOT_TOKEN в backend/.env")

resp = httpx.get(f"https://api.telegram.org/bot{token}/getUpdates", timeout=10)
data = resp.json()

if not data.get("ok"):
    raise SystemExit(f"Ошибка Telegram: {data.get('description')}")

updates = data.get("result", [])
if not updates:
    raise SystemExit(
        "Обновлений нет. Открой своего бота в Telegram, нажми Start / отправь сообщение и запусти скрипт снова."
    )

seen = {}
for upd in updates:
    msg = upd.get("message") or upd.get("edited_message") or {}
    chat = msg.get("chat")
    if chat:
        seen[chat["id"]] = chat.get("username") or chat.get("first_name") or "—"

print("Найденные чаты (chat_id → кто):")
for chat_id, who in seen.items():
    print(f"  {chat_id}  →  {who}")
print("\nВпиши нужный chat_id в backend/.env → TELEGRAM_CHAT_ID")
