# PyForge — personal developer learning lab

[Live demo](https://pyforge-nu.vercel.app/)

462 lessons across Python, DSA, FastAPI, AI/ML, SQL and Developer Tools. React frontend, browser Python execution via Pyodide, optional FastAPI/SQLAlchemy backend.

## Local setup
Install Node.js 22 and Python 3.12.
```sh
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Internet is required for Pyodide and packages. Progress and drafts are browser-local; export a backup from the dashboard before changing devices.

Optional backend (not used by the current learning frontend):
```sh
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# Linux/macOS: source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```
SQLite is the default; set DATABASE_URL for MySQL and CORS_ORIGINS for allowed origins. The progress API is unauthenticated and not suitable for shared public progress storage.

## Quality checks
From frontend: npm run build; node scripts/validate.mjs.
From backend: python -m pytest.
Lesson records live in frontend/src/lessons.js and imported batches; walkthroughs in guides.js and batch exports. Keep IDs stable, include boundary tests and plausible quiz distractors. Package-dependent browser exercises need separate browser testing.

## Limitations
Local-first, no accounts or cross-device sync. Tests are visible, not secure assessments. Recommendations are rule-based. Postman and Alembic exercises include simulations; use actual tools locally. Offline execution is not guaranteed.
