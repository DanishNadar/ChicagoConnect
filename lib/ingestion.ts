import { eventCache } from "@/lib/event-cache";

// Keeps the legacy cron/admin routes useful without requiring a database.
export async function synchronizeEvents() { const snapshot=await eventCache({force:true}); const errors=snapshot.sources.filter(source=>source.status==="degraded").length; return { status:errors===snapshot.sources.length?"failed" as const:"success" as const, discovered:snapshot.events.length, inserted:0, updated:0, errors, fetchedAt:snapshot.fetchedAt }; }
