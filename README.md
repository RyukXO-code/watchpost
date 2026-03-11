# ◈ Watchpost

> Open source API monitoring tool with real-time status, latency tracking, and email alerts.

Built with **FastAPI** + **React** + **Python**

[![MIT License](https://img.shields.io/badge/License-MIT-7c5cfc.svg)](LICENSE)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-00e676.svg)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18+-00b0ff.svg)](https://reactjs.org)
[![Python](https://img.shields.io/badge/Python-3.10+-ffea00.svg)](https://python.org)

---

## Features

- **Real HTTP Monitoring** — actually pings your endpoints using async HTTP requests
- **Auto Scheduling** — checks endpoints automatically on a configurable interval (30s, 1min, 5min etc.)
- **Live Dashboard** — real-time status, latency, uptime % and check history
- **Email Alerts** — get notified instantly when an endpoint goes down or recovers
- **Latency Charts** — visualize response times over the last 20 checks
- **Uptime History** — 30-block visual uptime history per endpoint
- **REST API** — full FastAPI backend with interactive Swagger docs
- **Open Source** — free to use, modify and self-host

---

## Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Backend   | Python, FastAPI, httpx  |
| Scheduler | APScheduler             |
| Frontend  | React, Vite, Axios      |
| Alerts    | fastapi-mail (Gmail)    |

---

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+
- A Gmail account (for email alerts)

### 1. Clone the repository

```bash
git clone https://github.com/RyukXO-code/watchpost.git
cd watchpost
```

### 2. Set up the backend

```bash
# Create and activate virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate

# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your Gmail credentials:

```env
MAIL_USERNAME=yourgmail@gmail.com
MAIL_PASSWORD=your_16_char_app_password
MAIL_FROM=yourgmail@gmail.com
ALERT_EMAIL=recipient@gmail.com
```

> **Note:** For `MAIL_PASSWORD` you need a Gmail App Password, not your regular password.
> Get one at: https://myaccount.google.com/apppasswords

### 4. Start the backend

```bash
python -m uvicorn app.main:app --reload
```

Backend runs at: `http://127.0.0.1:8000`  
API Docs at: `http://127.0.0.1:8000/docs`

### 5. Set up and start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Usage

### Adding an endpoint to monitor

**From the dashboard:**
- Click **"+ Add Endpoint"**
- Fill in name, URL, HTTP method, and check interval
- Click **"Add Endpoint"**

**From the API docs:**
- Go to `http://127.0.0.1:8000/docs`
- Use `POST /endpoints` with this body:

```json
{
  "name": "My API",
  "url": "https://api.example.com/health",
  "method": "GET",
  "interval": 60
}
```

### Triggering a manual check

- Click on any endpoint in the dashboard
- Click **"↻ Check now"** in the detail panel

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/endpoints` | List all monitored endpoints |
| POST | `/endpoints` | Add a new endpoint |
| DELETE | `/endpoints/{id}` | Remove an endpoint |
| POST | `/endpoints/{id}/check` | Manually trigger a check |

Full interactive docs available at `/docs` when the server is running.

---

## Docker

```bash
docker-compose up
```

---

## Project Structure

```
watchpost/
├── app/
│   ├── main.py        ← FastAPI routes
│   ├── monitor.py     ← Pinging + alert logic
│   ├── alerts.py      ← Email alert system
│   ├── models.py      ← Pydantic data models
│   └── __init__.py
├── frontend/
│   ├── src/
│   │   └── App.jsx    ← React dashboard
│   └── package.json
├── .env.example       ← Environment variable template
├── requirements.txt   ← Python dependencies
├── docker-compose.yml ← Docker setup
├── LICENSE
└── README.md
```

---

## Roadmap

- [x] Real HTTP monitoring
- [x] Auto scheduling
- [x] Email alerts
- [x] React dashboard
- [ ] Slack alerts
- [ ] Database persistence
- [ ] Authentication
- [ ] Deploy to cloud

---

## Author

**Sagnik Chakraborty**

- GitHub: [@RyukXO-code](https://github.com/RyukXO-code)
- LinkedIn: [Sagnik Chakraborty](https://www.linkedin.com/in/sagnik-chakraborty-a56813338/)

---

## License

This project is licensed under the [MIT License](LICENSE) — feel free to use, modify and share it.

---

*If you find this useful, please consider giving it a ⭐ on GitHub!*
