# MIGA AI — permanent platform (1.0 foundation)

This is one continuing project/repository. MIGA 1.0 is the first public release; future versions are prepared inside the same codebase and Studio rather than as separate projects.

## Included foundation
- `frontend/`: Next.js + React + TypeScript chat UI and Creator Studio screen.
- `backend/`: FastAPI API, server-side AI-provider adapter, SQLite-backed shared knowledge and release registry.
- Role checks are enforced by the backend: creators can publish; the developer can prepare drafts and add knowledge.
- Published knowledge is supplied as reference context to the public MIGA chat.
- PWA manifest and service worker foundation for install-from-website support.

## Project roles
- Creators/owners: `gyuhisp5_games` and `Tmito and Tminyo`.
- Developer: `gyuhisp5_games`.
- Only creators can publish releases or publish shared knowledge. The developer can prepare and test drafts.
- Ordinary users only use the public chat.

## Run locally (Windows PowerShell)
### Backend
```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit .env: set an AI provider URL/model/key and generate separate long random Studio tokens.
uvicorn app.main:app --reload --port 8000
```
### Frontend
```powershell
cd frontend
npm install
Copy-Item .env.local.example .env.local
npm run dev
```
Open http://localhost:3000. Open `/studio` for the staff workspace and enter the matching Studio token.

## Important limits before public launch
This is a development foundation, not a production-ready service. Before public hosting, add real individual sign-in (OAuth/passkeys), secure secret provisioning, database migrations/backups, audit logs, rate limiting, abuse protection, file scanning, monitoring, tests, and a security review. The included token-based Studio gate is a starter access-control mechanism; never share tokens or commit `.env` files. Do not use the SQLite database on ephemeral hosting without persistent storage.

The AI provider is not included and API usage may cost money separately from a ChatGPT subscription. MIGA will not answer until a compatible provider is configured server-side.

## Single-project version workflow
1. Developer creates a draft release in Creator Studio.
2. Developer tests it privately; draft releases do not change public production version.
3. A creator reviews and publishes the chosen release.
4. The public chat reports the current production version. Keep backups so a previous release can be restored.

## MIGA Worlds
Cosmos, History, Science and Tech are proposed future modes. They are not implemented in this 1.0 foundation; the architecture can add them later without creating separate MIGA projects.
