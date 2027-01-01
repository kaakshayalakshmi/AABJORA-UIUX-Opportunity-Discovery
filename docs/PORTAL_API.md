# AAPJMORA Portal API

Base URL: `http://127.0.0.1:8787/api`. Requests and responses use JSON. Login/register create an HttpOnly session cookie. Postman should retain cookies automatically. The user role is determined server-side; only admins may access `/admin/*` APIs. Registration and application creation return 201 Created; successful reads and updates return 200 OK.

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/health` | Public |
| GET | `/categories` | Public |
| GET | `/opportunities` | Public |
| GET | `/opportunities/:id` | Public |
| GET | `/live` | Public, external provider |
| POST | `/auth/register` | Public; name, email, password, field |
| POST | `/auth/login` | Public; email, password |
| GET | `/auth/me` | Public; session user or null |
| POST | `/auth/logout` | Signed-in session |
| PUT | `/profile` | Signed in; name, field, location, skills, bio |
| GET | `/saved` | Signed in |
| POST, DELETE | `/saved/:id` | Signed in |
| GET, POST | `/applications` | Student; POST body includes opportunityId, phone, education, coverLetter, optional resumeUrl |
| PATCH | `/applications/:id/withdraw` | Application owner |
| GET | `/notifications` | Signed in |
| PATCH | `/notifications/read` | Signed in |
| GET | `/admin/overview` | Admin only |
| POST | `/admin/opportunities` | Admin only |
| PUT, DELETE | `/admin/opportunities/:id` | Admin only; DELETE archives |
| PATCH | `/admin/applications/:id` | Admin only; status |

Status values: Submitted, Under review, Shortlisted, Interview, Accepted, Rejected, Withdrawn. User withdrawals are not reversible in the interface. Demo records remain labelled in the catalogue and application dashboard.

The automated API test exercises the local SQLite database, with success statuses, 401 invalid login, 403 authorization, 409 duplicate submission and 404 archived listing. External feed uptime depends on the provider; failure returns 503 rather than fabricated records.
