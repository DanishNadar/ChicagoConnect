# Chicago Connect

A single-page Next.js app that scans public Chicago event sources and downloads the results as an Excel workbook.

## Use

Open the site and click **Run workflow**. The server scans every configured source (in parallel, usually 15–30 seconds), then downloads `chicago-connect-events-YYYY-MM-DD.xlsx` with two sheets:

- **Networking events** — one filterable row per event: Chicago-local dates, organizer, venue, categories, price, relevance, and clickable registration/source links.
- **Export information** — generation time, record count, and scope.

Only professional and networking events are kept. `lib/filtering.ts` drops application deadlines and employer-only tickets, gaming and entertainment events, and casual events such as holiday parties and socials unless they explicitly offer professional networking. The page lists every filtered-out event with its reason, and shows which sources succeeded or failed. Runs are limited to one per 30 seconds per IP.

## Run locally

1. Copy `.env.example` to `.env.local` (every value is optional).
2. `npm install`, then `npm run dev` and open http://localhost:3000.

`npm run export:events` runs the same workflow from the command line and writes the workbook to `exports/`.

## Sources

No-key sources (always on): Chicago InfoSec Events, 47Hz Chicago Tech & Startup Events, DePaul University Events. Optional: Ticketmaster (`TICKETMASTER_API_KEY`), Meetup Pro (`MEETUP_ACCESS_TOKEN` + `MEETUP_PRO_NETWORK_URLNAME`), and permitted JSON-LD pages (`SCRAPE_SOURCES_JSON`). Add a source by implementing `EventSourceAdapter` and registering it in `lib/extraction/index.ts`.

See [deployment](docs/deployment.md), [architecture](docs/architecture.md), and [source research](docs/sources.md).
