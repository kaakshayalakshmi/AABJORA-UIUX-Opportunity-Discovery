# Opportunity API and application handoff

## Runtime modes

The default `jobicy` mode requests the local feed proxy at `GET /api/jobicy`; run `npm run dev:feed` beside Vite. A failed source request renders an error state and never becomes fictional data.

To use the team Spring Boot backend, copy `.env.example` to `.env` and set:

```dotenv
VITE_OPPORTUNITY_SOURCE=spring
VITE_API_BASE_URL=http://localhost:8080
VITE_APPLICATION_ROUTE=/apply
```

The browser never connects to MySQL. The architecture is React → Spring Boot REST API → MySQL.

## Spring Boot contract

| Method | Route | Response |
| --- | --- | --- |
| `GET` | `/api/opportunities` | Array, or a Spring `Page` with a `content` array |
| `GET` | `/api/opportunities/{id}` | One opportunity, or `404` if absent |

The adapter also accepts top-level `opportunities` or `items` arrays. Its normalized DTO is:

```json
{
  "id": "fe-001",
  "title": "Frontend Developer Intern",
  "company": "Nimbly Labs",
  "location": "Bengaluru, Karnataka",
  "workMode": "Hybrid",
  "type": "Internship",
  "category": "Engineering",
  "compensationMin": 18000,
  "compensationMax": 18000,
  "compensationCurrency": "INR",
  "compensationPeriod": "monthly",
  "compensationLabel": "₹18,000 / month",
  "skills": ["React", "JavaScript"],
  "deadline": "2027-01-12",
  "status": "Open",
  "description": "...",
  "applicationUrl": null
}
```

Use `null`, never zero, for undisclosed compensation. Compensation filters compare only a selected currency and period, so annual salaries and monthly stipends are never mixed. Past deadlines become visibly expired and disable the handoff.

## Application teammate contract

When `applicationUrl` is supplied, its button opens that configured source. Otherwise `VITE_APPLICATION_ROUTE` receives only these non-sensitive query values:

```text
opportunityId
title
company
deadline
type
```

The application teammate owns authentication, submission, validation, and successful-submission messages. This module never claims an application was submitted.
