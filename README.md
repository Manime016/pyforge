# PyForge — local learning edition
React + FastAPI + SQLAlchemy, with MySQL support and SQLite fallback. 16 lessons, four tracks, quizzes, executable Python challenges, XP, saved drafts and rule-based recommendations.

## Windows setup (PowerShell)
Install Node.js 20+ and Python 3.11 or 3.12. Extract this ZIP. Open two terminals in the extracted pyforge directory.

Terminal 1:
```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```
Terminal 2:
```powershell
cd frontend
npm install
npm run dev
```
Open http://127.0.0.1:5173. API docs: http://127.0.0.1:8000/docs.

## MySQL (optional but supported)
Before starting backend, create database in MySQL:
```sql
CREATE DATABASE pyforge CHARACTER SET utf8mb4;
```
Copy backend/.env.example to backend/.env and replace username/password. URL-encode special characters in password. Use a dedicated database user with permissions on pyforge. If no DATABASE_URL is supplied, SQLite is used automatically. Switching databases does not migrate progress.

## Notes
- Internet needed for initial npm/pip installs and Pyodide runtime/packages from CDN. No paid API needed.
- Python runs in a browser worker, not on the backend. Stop terminates the worker. FastAPI challenges are service-layer simulations; real API practice can be done using this project's backend and Swagger UI.
- Adaptive logic recommends the first unfinished lesson, prioritizing unfinished lessons with repeated attempts. It is rule-based, not AI tutoring. XP is awarded once per passed quiz and coding challenge. Tests are visible in source, not secure assessments.
- Single-user local application, no login or multi-user isolation. Do not expose publicly. Progress endpoint trusts local client. Drafts save on explicit Save draft, correct quiz or test submission. No automatic deployment.
- Extend curriculum in frontend/src/lessons.js.
