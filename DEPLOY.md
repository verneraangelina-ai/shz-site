# Публикация сайта SHZ на VPS

Инструкция для сервера на **Ubuntu 22.04/24.04**. Сайт и форма заявок живут
на одном адресе: Nginx отдаёт статику, а запросы `/api/*` уходят на FastAPI.

Итоговая схема:

```
Посетитель → Nginx (80/443) ─┬─ /            → dist/ (собранный сайт)
                             └─ /api/...      → uvicorn (FastAPI :8000) → Telegram
```

---

---

## 🐳 Быстрый способ — Docker (рекомендуется)

Если на машине есть Docker, всё поднимается одной командой — образ сам собирает
фронтенд и запускает бэкенд, отдающий сайт и форму с одного адреса.

**Перед запуском** создай `backend/.env` (по образцу `backend/.env.example`) с токеном
и chat_id — секреты не пекутся в образ, а передаются из этого файла.

```bash
# собрать и запустить в фоне
docker compose up -d --build
# сайт → http://localhost:8000

docker compose logs -f      # смотреть логи
docker compose down         # остановить
```

Обновить после правок: `docker compose up -d --build` (пересоберёт и перезапустит).

**На VPS c Docker:**
1. Установи Docker: `curl -fsSL https://get.docker.com | sh`.
2. Залей проект, создай `backend/.env` (не забудь `ALLOWED_ORIGINS=https://твойдомен`).
3. `docker compose up -d --build`.
4. Для домена и HTTPS поставь перед контейнером обратный прокси — проще всего
   **Caddy** (сам выпускает сертификат): проксируй `твойдомен → 127.0.0.1:8000`.
   Или Nginx + certbot, как в разделе ниже (proxy_pass на `http://127.0.0.1:8000`).

> Имя проекта задано в `docker-compose.yml` (`name: shz-site`), потому что папка
> названа кириллицей — иначе Docker не может вывести имя проекта из неё.

Ниже — **ручной способ без Docker** (если Docker не используешь).

---

## 0. Что нужно заранее

- VPS с Ubuntu и доступом по SSH (root или sudo-пользователь).
- Домен, у которого A-запись указывает на IP сервера (например, `shz.ru`).
- **Перевыпусти токен бота** у @BotFather (`/revoke`) — старый светился в переписке.
  Новый впишешь в `backend/.env` на шаге 4.

---

## 1. Ставим системные пакеты

```bash
sudo apt update
sudo apt install -y nginx python3-venv python3-pip curl

# Node.js 20 (для сборки фронтенда)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

node -v && python3 --version   # проверка
```

## 2. Кладём проект на сервер

Залей папку проекта в `/var/www/shz` (через `git clone`, `scp` или `rsync`).
Пример через rsync с локального компьютера:

```bash
rsync -av --exclude node_modules --exclude .venv --exclude dist \
  ./ user@СЕРВЕР:/var/www/shz/
```

Дальше все команды — на сервере, из папки проекта:

```bash
cd /var/www/shz
```

## 3. Собираем фронтенд

```bash
npm install
npm run build      # появится папка dist/
```

## 4. Настраиваем бэкенд

```bash
cd /var/www/shz/backend
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
```

Создай файл `backend/.env` (по образцу `.env.example`) и впиши свои значения:

```ini
TELEGRAM_BOT_TOKEN=сюда_новый_токен_от_BotFather
TELEGRAM_CHAT_ID=сюда_твой_chat_id
ALLOWED_ORIGINS=https://shz.ru,https://www.shz.ru
```

Проверка, что бэкенд запускается:

```bash
.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8000
# в другом окне: curl http://127.0.0.1:8000/api/health
# должно вернуть {"ok":true,"bot_configured":true,"chat_configured":true}
# затем Ctrl+C
```

## 5. Демонизируем бэкенд (systemd)

```bash
sudo cp /var/www/shz/deploy/shz-backend.service /etc/systemd/system/
# при необходимости поправь пути/пользователя внутри файла
sudo systemctl daemon-reload
sudo systemctl enable --now shz-backend
sudo systemctl status shz-backend      # должно быть active (running)
```

## 6. Настраиваем Nginx

```bash
sudo cp /var/www/shz/deploy/nginx.conf.example /etc/nginx/sites-available/shz
sudo nano /etc/nginx/sites-available/shz     # замени example.com на свой домен
sudo ln -s /etc/nginx/sites-available/shz /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default  # убрать заглушку, если мешает
sudo nginx -t && sudo systemctl reload nginx
```

Проверь права: у Nginx должен быть доступ к `dist/`. Обычно достаточно, чтобы
папка `/var/www/shz` принадлежала твоему пользователю и была читаема.

## 7. Включаем HTTPS (бесплатный сертификат)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d shz.ru -d www.shz.ru
```

Certbot сам пропишет 443 и редирект с http на https. Готово — сайт открывается
по `https://shz.ru`, а заявки с формы приходят в Telegram.

---

## Обновление сайта (когда что-то поменяли)

```bash
cd /var/www/shz
# залить новые файлы (git pull / rsync), затем:
npm install && npm run build          # пересобрать фронтенд
sudo systemctl restart shz-backend    # если менялся бэкенд
```

Фронтенд подхватывается сразу (Nginx отдаёт свежий `dist/`), бэкенд — после restart.

---

## Полезные команды

```bash
sudo systemctl status shz-backend        # состояние бэкенда
sudo journalctl -u shz-backend -f        # логи бэкенда вживую
sudo tail -f /var/log/nginx/error.log    # ошибки Nginx
```

## Частые вопросы

- **Форма пишет ошибку/500.** Проверь `backend/.env` (токен и chat_id) и логи
  `journalctl -u shz-backend -f`.
- **Сайт открывается, но стили/картинки не грузятся.** Проверь, что `dist/` собран
  (`npm run build`) и путь `root` в конфиге Nginx указывает на `/var/www/shz/dist`.
- **502 Bad Gateway.** Не запущен бэкенд — `sudo systemctl restart shz-backend`.

> Секреты (`backend/.env`) не попадают в git. Не коммить их и не выкладывай публично.
