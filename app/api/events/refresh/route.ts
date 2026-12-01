import { NextRequest, NextResponse } from "next/server";
import { cacheAgeSeconds, eventCache } from "@/lib/event-cache";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const RATE_LIMIT_MS = 60_000;
declare global { var chicagoConnectRefreshes: Map<string, number> | undefined; }
const refreshes = globalThis.chicagoConnectRefreshes ?? new Map<string, number>();
globalThis.chicagoConnectRefreshes = refreshes;
export async function POST(request:NextRequest) { const ip=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"; const last=refreshes.get(ip)??0; if(Date.now()-last<RATE_LIMIT_MS)return NextResponse.json({error:"Please wait a minute before refreshing again.",cacheAgeSeconds:cacheAgeSeconds()},{status:429,headers:{"cache-control":"no-store"}}); refreshes.set(ip,Date.now()); const snapshot=await eventCache({force:true}); return NextResponse.json({data:{events:snapshot.events.length,fetchedAt:snapshot.fetchedAt,sources:snapshot.sources}},{headers:{"cache-control":"no-store"}}); }
