# Architecture

`Adapter → extraction → sanitize/normalize → validate → classify/score → short-lived server cache → API/UI`.

Each adapter runs in its own error boundary. A failed source is marked `degraded`; the cache keeps the most recent successful results for the life of the server instance. Cache reads last 15 minutes and a user-requested refresh rescans approved sources (rate-limited to one refresh per minute per client). Relevance uses transparent rules: networking intent (25), technical/category relevance (30), field quality (20), time proximity (15), and accessibility/free attendance (10), clamped to 0–100.
