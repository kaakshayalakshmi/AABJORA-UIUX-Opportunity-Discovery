# Module Architecture

```text
src/
├── components/       Reusable navigation, cards, filters, feedback states
├── context/          Saved/recent opportunities and color-theme preferences
├── data/             Clearly marked illustrative demo records
├── pages/            Home, listings, detail, handoff, and fallback routes
├── services/         Axios configuration and demo/live opportunity adapter
├── styles/           Tokens, responsive layout, components, reduced-motion rules
└── utils/            URL-backed filtering and Vitest coverage
```

`AppContext` persists only non-sensitive UI preferences (`savedIds`, `recentIds`, theme) in browser local storage. Opportunity data comes through `opportunityService`: mock data in demo mode and explicit live API calls otherwise. Pages own request loading/error state; components remain focused on presentation and accessible interaction.

## Presentation/viva summary

“AABJORA is an opportunity-discovery frontend for students and early-career job seekers. I designed the responsive UI, brand system, home screen, job and internship discovery, search/filter logic, opportunity details, and a demo-to-live API adapter. The application maintains shareable filter URLs, handles loading/empty/error states, stores saved and recently viewed roles locally, and has clear handoff points for the team’s authentication and application workflows.”
