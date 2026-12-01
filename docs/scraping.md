# Structured-data scraping

Chicago Connect can extract public Schema.org `Event` JSON-LD from explicitly approved event-page URLs. Configure up to ten sources through `SCRAPE_SOURCES_JSON` in `.env.local`. Each source must specify an ID, display name, HTTPS URL, and optional host allowlist.

The scraper fetches only the configured HTTPS hosts, verifies every redirect remains in that allowlist, uses a timeout, and reads only `application/ld+json` event metadata. It does not sign in, execute browser automation, work around access restrictions, or bypass anti-bot controls. Add a source only after confirming that its terms permit this access.
