# syntax=docker/dockerfile:1

# ─────────────────────────────────────────────────────────────
#  Один образ: собирает фронтенд и запускает бэкенд,
#  который отдаёт и сайт, и форму заявок с одного адреса (:8000).
# ─────────────────────────────────────────────────────────────

# ── Стадия 1: сборка фронтенда (Node) ──
FROM node:20-alpine AS frontend
WORKDIR /app

# Сначала зависимости — так слой кэшируется, пока не менялся package.json
COPY package.json package-lock.json ./
RUN npm ci

# Затем исходники и сборка → /app/dist
COPY . .
RUN npm run build

# ── Стадия 2: бэкенд + отдача сайта (Python) ──
FROM python:3.12-slim AS runtime
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1
WORKDIR /app/backend

COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Код бэкенда
COPY backend/ ./
# Собранный фронтенд из стадии 1 (main.py ищет его в ../dist → /app/dist)
COPY --from=frontend /app/dist /app/dist

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
