# AAPJMORA — Online Job & Internship Portal

A complete career-portal prototype with an original, responsive React UI, Node.js REST API and persistent SQLite database. It replaces the earlier opportunity-discovery-only screens in this repository.

## Features

- Registration/login, hashed passwords (scrypt), server-side sessions and role-based access.
- Explore jobs and internships in 18 career fields; filter by search, location, type, remote/hybrid/on-site mode and application month. January–May 2027 demonstration listings cover multiple professions.
- Opportunity detail, saved opportunities, application submission and status tracking, résumé links and student profile.
- Admin panel: create/edit/archive opportunities, review applications, change status, inspect registered users. Notifications are created for application and status changes.
- Live external remote jobs from Jobicy. External listings redirect to their source; no fake application is reported.
- 30 explicitly labelled demonstration records, **not actual vacancies**. Real portal listings must be added by an authorized admin; there is no licensed feed covering all job boards, cities or future vacancies.

## Run locally in VS Code

Requires Node.js 24+ and npm. Open this repository in VS Code and run:

```powershell
npm ci
npm run build
npm start
```

Open **http://127.0.0.1:8787**. `run-local.cmd` is a Windows convenience launcher. For frontend development, use two terminals: `npm run dev:api` then `npm run dev` (Vite proxies `/api`). The database is created at `data/aapjmora.sqlite` and is excluded from Git. No external database installation is required.

### Local admin account

Before the first server start, set your own long password in a local terminal (never commit it):

```powershell
$env:ADMIN_EMAIL = 'admin@aapjmora.local'
$env:ADMIN_PASSWORD = Read-Host 'Enter an administrator password (at least 12 characters)'
npm start
```

The bootstrap account is created once if that email is not registered. Login via `/login`. Students register normally. Demo submissions are persisted but should never be represented as genuine job applications.

## Backend architecture

- `server/portal.mjs`: HTTP API, validation, access controls, sessions, SQLite schema, static production serving.
- `server/seed.mjs`: labelled sample listings and career field catalogue.
- `server/jobicy-feed.mjs`: remote source integration (cached for an hour).
- `src/portal/`: active discovery, account, shared UI and dashboard modules.
- `src/styles/portal.css`: responsive original design system.
- Earlier modules/specifications remain in Git for historical/team integration reference; they are not the active application entry point.

## QA and Postman

`npm run build`, `npm test`, and `npm run test:api` verify the application build and functionality. The API integration test uses an isolated temporary database and checks success responses, registration, wrong credentials, authorization, duplicate applications, profile, saved opportunities, admin CRUD, application review and notifications.

Import `docs/AAPJMORA.postman_collection.json` into Postman. Run Health, List Opportunities, Get Opportunity, and Categories with the backend running. Other requests use Postman's cookie jar and local collection variables; see `docs/PORTAL_API.md`. See `docs/PORTAL_API.md` for authentication and API endpoints.

## Deployment

Use a Node.js host that supports persistent storage, Node 24, a public HTTPS URL, and environmental secrets. Build command: `npm ci && npm run build`; start command: `npm start`. Set `PORT` as required by hosting, `NODE_ENV=production`, `DATABASE_PATH` to a persistent volume path, and private `ADMIN_EMAIL`/`ADMIN_PASSWORD` variables. Do not put credentials, session tokens or the database in GitHub. The app serves the built React SPA and API from the same origin. GitHub Pages alone cannot run this backend. Full production readiness requires backup/restore, monitoring, security review, privacy terms, email verification, password reset and compliant job-feed agreements; this is a functional student project, not a guarantee of unlimited availability.
