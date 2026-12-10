# Live listings: current integration

Run these in two PowerShell terminals in the project directory:

```powershell
npm ci
npm run dev:feed
```

```powershell
npm run dev
```

The frontend requests up to 500 recent remote listings from Jobicy through the local feed service. It follows up to five cursor pages sequentially in one synchronization pass and caches successful requests for at least one hour, preserving the original Jobicy URL and source attribution. The API's location indicates eligibility, which may exclude India. Open the original listing for the latest status and application instructions; listings may close early, and Jobicy does not independently guarantee every claim.

An upstream failure displays an error rather than substituting fictional listings. Undisclosed compensation remains undisclosed. Salary/stipend ranges require a matching currency and pay period and compare overlapping disclosed ranges; unknown compensation is excluded. The current feed does not cover all listings, or all providers, and cannot guarantee internship availability.

The local proxy is for development only: it listens on localhost, stores cache in memory, and has no persistence, multi-instance coordination, production monitoring, or production deployment. Supporting thousands of users requires a hosted backend, shared cache, observability, rate limits, source licensing, safe deduplication, pagination, and current status checks. API response verification and freshness policies need production testing.

Internshala and Unstop are not connected. Obtain authorized API/feed access or explicit agreements before including their listings. Adzuna offers an API, but its terms require attribution and can require a licence for ongoing or commercial use. Provider documentation: https://github.com/Jobicy/remote-jobs-api and https://developer.adzuna.com/docs/terms_of_service.

The old `AABJORA_UI_UX_Opportunity_Discovery.zip` predates this integration and contains illustrative demo data. Do not distribute it as a live-listings build.
