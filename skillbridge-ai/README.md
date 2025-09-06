# SkillBridge AI (Hackathon Starter)

## Quick Start
### 1) Server
```bash
cd server
cp .env.example .env
npm i
npm run dev
```

### 2) Client
```bash
cd client
npm i
npm run dev
```
Set `VITE_API_URL=http://localhost:4000/api` in a `.env` (client) if needed.

## Notes
- Auth is email-only (demo). Server returns JWT and also sets httpOnly cookie.
- External APIs (Adzuna, ParallelDots, FullContact) are optional. Without keys, routes return best-effort results or mocks.
