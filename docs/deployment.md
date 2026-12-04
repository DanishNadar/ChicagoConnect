# Deployment

1. Import the repository in Vercel (framework preset: Next.js).
2. Optionally add `TICKETMASTER_API_KEY`, `MEETUP_ACCESS_TOKEN` + `MEETUP_PRO_NETWORK_URLNAME`, and `SCRAPE_SOURCES_JSON` under Environment Variables to enable extra sources.
3. Deploy. No database, storage, or cron is required: each click of **Run workflow** scans the sources and returns a freshly generated workbook.
