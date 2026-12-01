import { adapters } from "@/lib/extraction";
import type { NetworkingEvent } from "@/lib/types";

const CACHE_TTL_MS = 15 * 60 * 1000;
type SourceState = { id:string; name:string; status:"active"|"degraded"; lastSuccessAt:Date|null; lastError:string|null };
type CacheState = { events:NetworkingEvent[]; fetchedAt:Date|null; sources:SourceState[]; pending:Promise<CacheState>|null };
declare global { var chicagoConnectEventCache: CacheState | undefined; }
const state: CacheState = globalThis.chicagoConnectEventCache ?? { events:[], fetchedAt:null, sources:[], pending:null };
globalThis.chicagoConnectEventCache = state;

// Sources are fetched in parallel (keeps serverless runs short), then merged in adapter order so dedupe precedence is unchanged.
async function scan(): Promise<CacheState> { const results = await Promise.allSettled(adapters.map(async adapter => adapter.validateEvents(await adapter.normalizeEvents(await adapter.fetchEvents())))); const found = new Map<string, NetworkingEvent>(); const sources:SourceState[] = []; results.forEach((result, index) => { const adapter = adapters[index]; if (result.status === "fulfilled") { result.value.forEach(event => found.set(event.canonicalKey, event)); sources.push({ id:adapter.sourceId, name:adapter.sourceName, status:"active", lastSuccessAt:new Date(), lastError:null }); } else { sources.push({ id:adapter.sourceId, name:adapter.sourceName, status:"degraded", lastSuccessAt:null, lastError:result.reason instanceof Error ? result.reason.message : "Unknown source failure" }); } }); state.events = [...found.values()]; state.fetchedAt = new Date(); state.sources = sources; return state; }
export async function eventCache(options: { force?:boolean } = {}) { const fresh = state.fetchedAt && Date.now() - state.fetchedAt.getTime() < CACHE_TTL_MS; if (!options.force && fresh) return state; if (state.pending) return state.pending; state.pending = scan().finally(() => { state.pending = null; }); return state.pending; }
export function cacheAgeSeconds() { return state.fetchedAt ? Math.floor((Date.now() - state.fetchedAt.getTime()) / 1000) : null; }
