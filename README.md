# Chicago Connect

Chicago Connect is a Next.js event-discovery service with a live, public Chicago InfoSec ICS adapter, optional Ticketmaster Discovery API adapter, a short-lived on-demand server cache, secured optional sync routes, and a responsive discovery UI.

## Run locally

1. Copy `.env.example` to `.env.local`; no database configuration is required.
2. Run `npm install` followed by `npm run dev`.
3. Visit `/explore` and choose **Refresh live events** to rescan approved public sources. Results stay in a 15-minute server cache; each refresh is rate-limited per IP to respect the sources.
4. Visit `/`, `/explore`, `/calendar`, and `/pipeline`.

## Operations

The optional `vercel.json` cron can refresh the cache at 12:00 UTC using `CRON_SECRET`; admin refresh requires `ADMIN_SYNC_SECRET`; neither secret reaches the browser. Add the free `TICKETMASTER_API_KEY` to activate the official Ticketmaster adapter. Run `npm test` for deterministic classification, URL, and authorization tests and `npm run build` before deployment.

### Meetup

Meetup is optional and is disabled unless both `MEETUP_ACCESS_TOKEN` and `MEETUP_PRO_NETWORK_URLNAME` are set. Meetup’s current GraphQL API requires a Meetup Pro-approved OAuth/JWT integration; it is not a free anonymous citywide-search API. The adapter calls the documented `gql-ext` endpoint and retrieves upcoming events only from the configured, authorized Pro network.

## Excel exports

Use **Export Excel** from Explore to download the current filtered event set as an `.xlsx` workbook. It contains a filterable networking-events sheet with Chicago-local dates, categories, price, relevance, source attribution, and clickable registration/source links, plus an export-information sheet. Chicago Connect currently stores networking events—not standalone initiatives—so the workbook clearly records that scope.

### Web export (Vercel)

The home page (`/`) has a single **Run workflow** button. It calls `POST /api/run-export`, which runs the same workflow as `npm run export:events` (shared in `lib/export-workflow.ts`) and downloads `chicago-connect-events-YYYY-MM-DD.xlsx` in the browser. To deploy: import the repo in Vercel (framework preset: Next.js), copy any optional variables from `.env.example` into the project's Environment Variables, and deploy. No database or storage is needed; the file is generated per request. Runs are rate-limited to one per 30 seconds per IP.

### No-key command-line export

Run `npm run export:events` to scan the free public sources and write `exports/chicago-connect-events-YYYY-MM-DD.xlsx`. No Ticketmaster, Meetup, database, or account is required. The current no-key source is Chicago InfoSec Events; add permitted public JSON-LD pages to `SCRAPE_SOURCES_JSON` to expand the export.

See [source research](docs/sources.md), [architecture](docs/architecture.md), and [deployment](docs/deployment.md). Add a source by implementing `EventSourceAdapter` and registering it in `lib/extraction/index.ts`.
