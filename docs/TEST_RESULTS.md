# Test Results Summary

> Current checks include a passing build, lint, and unit suite. See `TEAM_INTEGRATION.md` for live-source and team-integration limits.

## Automated checks — 10 December 2026

| Check | Command / method | Result |
| --- | --- | --- |
| Production build | `npm run build` | Passed — Vite generated `dist/`. |
| Lint | `npm run lint` | Passed — active React and local feed source have no warnings or errors. |
| Unit tests | `npm run test` | Passed — 7 files, 18 tests. |
| Search | Local browser: searched `react` | Passed — URL became `?query=react`; one matching result appeared. |
| Combined URL filters | Local browser: `type=Internship&workMode=Remote` | Passed — two matching remote internships appeared; controls reflected both filters. |
| Details route | Local browser: `/opportunities/fe-001` | Passed — opportunity metadata, description, skills, benefits, and related roles appeared. |
| Missing opportunity | Local browser: `/opportunities/not-found` | Passed — informative retry/back state appeared. |
| Mobile filter drawer | Local browser at 390px | Passed — closed drawer was absent from accessibility tree; opening it exposed controls. |
| Responsive overflow | Browser widths 320, 375, 390, 768, 1024, 1440, 1920px | Passed — no document horizontal overflow detected. |
| Browser console | Browser developer log | Passed — no warnings or errors observed. |
| Delivery archive | Extracted ZIP, `npm ci --offline`, build, and unit tests in a clean temporary folder | Passed — archive extracted; 214 packages installed; production build and all 3 tests passed. |

## Manual visual inspection

Inspected the homepage at desktop (1920px), homepage at 320px, opportunity details at mobile width, and the mobile listing filter drawer. The source package does not include raster screenshots because inspection was performed through the live local browser session; the delivered app can reproduce each view with the commands in the README.

## Test scope limitations

- A live Spring Boot/API environment was not supplied, so live API request/authentication/application submission flows were not exercised.
- No automated screen-reader, color-contrast, or external accessibility audit was run.
- Cross-browser testing was limited to the supplied local browser environment.
