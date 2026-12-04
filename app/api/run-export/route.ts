import { NextRequest, NextResponse } from "next/server";
import { runExportWorkflow } from "@/lib/export-workflow";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Sources are scanned in parallel with ~12s timeouts each; leave generous headroom
export const maxDuration = 60;

const RATE_LIMIT_MS = 30_000;
declare global { var chicagoConnectExportRuns: Map<string, number> | undefined; }
const runs = globalThis.chicagoConnectExportRuns ?? new Map<string, number>();
globalThis.chicagoConnectExportRuns = runs;

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (Date.now() - (runs.get(ip) ?? 0) < RATE_LIMIT_MS) {
    return NextResponse.json({ error: "Please wait 30 seconds before running the workflow again." }, { status: 429, headers: { "cache-control": "no-store" } });
  }
  runs.set(ip, Date.now());
  try {
    const result = await runExportWorkflow("Chicago Connect web app");
    return NextResponse.json({
      filename: result.filename,
      events: result.events,
      excluded: result.excluded,
      sources: result.sources,
      workbookBase64: Buffer.from(result.workbook).toString("base64"),
    }, { headers: { "cache-control": "private, no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Export failed" }, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
