import { NextResponse } from "next/server";import { eventCache } from "@/lib/event-cache";export async function GET(){return NextResponse.json({data:(await eventCache()).sources})}
