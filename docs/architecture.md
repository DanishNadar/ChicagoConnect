# Architecture

Adapter → extraction → sanitize/normalize → validate → classify/score → Excel workbook (`lib/export-workflow.ts`) → `POST /api/run-export` or `npm run export:events`.

Adapters run in parallel, each in its own error boundary; a failed source is marked `degraded` and reported in the UI without failing the export. Relevance uses transparent rules: networking intent (25), technical/category relevance (30), field quality (20), time proximity (15), and accessibility/free attendance (10), clamped to 0–100.
