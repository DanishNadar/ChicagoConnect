import { buildEventWorkbook } from "@/lib/excel-export";
import { eventCache } from "@/lib/event-cache";
import { filterProfessionalEvents, type ExcludedEvent } from "@/lib/filtering";

export type ExportWorkflowResult = {
  filename: string;
  workbook: Uint8Array;
  events: number;
  excluded: ExcludedEvent[];
  sources: { name: string; status: "active" | "degraded"; error: string | null }[];
};

// Shared by the CLI script and the web route so both produce an identical workbook
export async function runExportWorkflow(generatedBy: string): Promise<ExportWorkflowResult> {
  const snapshot = await eventCache({ force: true });
  const sources = snapshot.sources.map(source => ({ name: source.name, status: source.status, error: source.lastError }));
  if (!snapshot.events.length) {
    const failures = snapshot.sources.filter(source => source.lastError).map(source => `${source.name}: ${source.lastError}`).join("; ");
    throw new Error(`No upcoming events were returned. ${failures || "Check your network connection and configured sources."}`);
  }
  const { kept, excluded } = filterProfessionalEvents(snapshot.events);
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
  const buffer = await buildEventWorkbook(kept, { source: "live public feeds", focus: "professional & networking only", generatedBy });
  return {
    filename: `chicago-connect-events-${date}.xlsx`,
    workbook: Uint8Array.from(buffer as unknown as ArrayLike<number>),
    events: kept.length,
    excluded,
    sources,
  };
}
