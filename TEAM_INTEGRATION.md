# AABJORA team integration guide

## Module and status

This module provides the responsive React interface for opportunity discovery: homepage, navigation, job and internship listings, search, source-derived category and location filters, compensation filters, detail pages, saved roles, and original listing links. Jobicy supplies the current real data. Authentication, application submission, dashboards, database storage, and administration belong to other team modules.

## Stack and project layout

Node 24, npm 11, React 19.3.1, React Router 7.18.7, Vite 8.4.1, Axios 1.22.0, Lucide React 1.88.0, Vitest 5.1.2, and ESLint 10.16.0 are resolved in `package-lock.json`.

```text
src/components/    Navigation, opportunity cards, filters, states, error boundary
src/context/       Browser-local theme, saved and recently viewed IDs
src/data/          Legacy demo test fixtures and category labels (not displayed as listings)
src/pages/         Homepage, jobs/internships listings, details, fallback routes
src/services/      Axios client, Jobicy adapter, service functions
src/styles/        Theme tokens and responsive CSS
src/utils/         Filtering and tests
server/jobicy.mjs  Local shared Jobicy feed proxy, 1-hour in-memory cache
docs/              Source, design, and architecture notes
```

## Installation and operation

Use separate PowerShell terminals in the extracted project folder:

```powershell
npm ci
npm run dev:feed
```

```powershell
npm run dev
```

`npm run build`, `npm run lint`, and `npm run test` build and verify the frontend. The frontend development server proxies `/api/jobicy` to the feed service at `127.0.0.1:8787`. The optional public `VITE_API_BASE_URL` can point to an explicitly configured API origin; it must never contain secrets. `.env.example` is included.

## Routes and reusable UI

`/`, `/jobs`, `/internships`, `/opportunities`, and `/opportunities/jobicy-<id>` are discovery routes. `/login`, `/register`, and `/apply` are integration handoff pages; replace them with team-owned routes. `OpportunityCard`, `Filters`, `Navbar`, `Footer`, `SearchBar`, `ErrorBoundary`, and `States` are reusable components. Any production web server must rewrite client-side routes to `index.html` while routing `/api/jobicy` to a real API service.

## Feed contract and backend integration

`GET /api/jobicy` returns `{ jobs: [...], fetchedAt: ISO8601, hasMore: boolean }` from the official Jobicy feed; errors return 503 with `{ error }`. The browser maps provider fields in `src/services/jobicy.js`. It preserves the source URL, salary currency/period, eligibility and expiry. Range filters compare only matching currency and pay period, and exclude undisclosed compensation. The local service starts at most one synchronization pass per hour and follows up to five cursor pages for a maximum of 500 entries. No provider keys are needed for this source.

For Spring Boot integration, implement a server-side provider interface and a normalized DTO. Adapt `opportunityService.js` to the agreed team endpoint and remove the temporary Node proxy once equivalent caching and source rules are handled by Java. A suggested DTO includes `id`, `title`, `company`, `location`, `workMode`, `type`, `category`, `experience`, `compensationMin`, `compensationMax`, `compensationCurrency`, `compensationPeriod`, `compensationLabel`, `skills`, `deadline`, `description`, `source`, `sourceUrl`, and `fetchedAt`. Preserve source-specific identifiers, missing values, attribution, original links, and expiry rules. Add tests for each provider's response mapping, duplicate handling, unavailable services, and filtering.

Additional providers need confirmed permissions, redistribution terms, and credentials where required. Keep credentials on the server, never in `VITE_` variables. Internshala and Unstop are not integrated.

## Team module connections

- Authentication: replace login/register placeholders, integrate the team's session strategy and protected routes; never put tokens in the browser preference store without the team's security decision.
- Applications: replace `/apply` with the team flow. Current real listings redirect to the original source instead of claiming a submission.
- Candidate dashboard: provide user/profile and application APIs from the team; saved IDs here are browser-local only.
- Admin dashboard: add authenticated team-owned moderation and listing management routes independently.
- Database: the frontend requires none. The current proxy cache is in memory; the team backend needs a shared persistent cache and scheduler for multiple instances.

## Integration cautions

This is not a deployed production system. Live source coverage is limited to up to 500 worldwide remote positions, potentially with few India-eligible internships. Listing availability can change before expiry. The local cache is not a multi-instance rate limiter and is not suitable for thousands of users. A production team must add shared caching, source-specific refresh controls, monitoring, API abuse controls, accessible keyboard/focus testing, and deployment/SPA route handling. Older docs and ZIP files describe a previous demo and must not be treated as current. Test real data and security in the combined application before launch.
