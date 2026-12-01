import { buildEventWorkbook } from "@/lib/excel-export";
import { eventCache } from "@/lib/event-cache";

export type ExportWorkflowResult = {
  filename: string;
  workbook: Uint8Array;
  events: number;
  sources: { name: string; status: "active" | "degraded"; error: string | null }[];
};

/**
 * The "export:events" workflow: force a fresh scan of every configured source and
 * build the same .xlsx workbook the CLI writes to exports/. Shared by the CLI script
 * and the web route so both produce an identical file structure.
 */
export async function runExportWorkflow(generatedBy: string): Promise<ExportWorkflowResult> {
  const snapshot = await eventCache({ force: true });
  const sources = snapshot.sources.map(source => ({ name: source.name, status: source.status, error: source.lastError }));
  if (!snapshot.events.length) {
    const failures = snapshot.sources.filter(source => source.lastError).map(source => `${source.name}: ${source.lastError}`).join("; ");
    throw new Error(`No upcoming events were returned. ${failures || "Check your network connection and configured sources."}`);
  }
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
  const buffer = await buildEventWorkbook(snapshot.events, { source: "live public feeds", generatedBy });
  return {
    filename: `chicago-connect-events-${date}.xlsx`,
    workbook: Uint8Array.from(buffer as unknown as ArrayLike<number>),
    events: snapshot.events.length,
    sources,
  };
}
