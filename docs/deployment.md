# Deployment

Set the optional `CRON_SECRET`, `ADMIN_SYNC_SECRET`, and `TICKETMASTER_API_KEY` values in Vercel. No database or migration is required. Vercel runs `/api/cron/sync-events` at 12:00 UTC daily after deployment and supplies `Authorization: Bearer $CRON_SECRET` when that environment variable is configured. Users can also refresh public sources from Explore; the cache is intentionally short-lived and not a persistent event archive.
