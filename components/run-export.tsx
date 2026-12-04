"use client";
import { Download, Play } from "lucide-react";
import { useState } from "react";

type Source = { name: string; status: "active" | "degraded"; error: string | null };
type Excluded = { title: string; startDate: string; sourceName: string; reason: string };
type ExportResponse = { filename: string; events: number; excluded: Excluded[]; sources: Source[]; workbookBase64: string };
type Result = Omit<ExportResponse, "workbookBase64"> & { url: string };

const xlsxType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function base64ToBlob(base64: string) {
  const bytes = Uint8Array.from(atob(base64), character => character.charCodeAt(0));
  return new Blob([bytes], { type: xlsxType });
}

export function RunExport() {
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function run() {
    setRunning(true); setError(null);
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
    try {
      const response = await fetch("/api/run-export", { method: "POST" });
      const body = await response.json().catch(() => ({ error: `Request failed (${response.status})` }));
      if (!response.ok) throw new Error(body.error);
      const { workbookBase64, ...summary } = body as ExportResponse;
      const url = URL.createObjectURL(base64ToBlob(workbookBase64));
      setResult({ ...summary, url });
      const link = document.createElement("a");
      link.href = url; link.download = summary.filename; link.click();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="glass" style={{ padding: 24, borderRadius: 16, marginTop: 24 }}>
      <button className="button" type="button" disabled={running} onClick={run}>
        <Play size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />
        {running ? "Scanning sources… (up to a minute)" : "Run workflow"}
      </button>
      {error && <p style={{ color: "#ff8a95", marginTop: 16 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 20 }}>
          <p><b>{result.events}</b> professional & networking events kept, <b>{result.excluded.length}</b> filtered out.</p>
          <a className="button secondary" href={result.url} download={result.filename} style={{ display: "inline-block", margin: "8px 0 16px" }}>
            <Download size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />Download {result.filename}
          </a>
          <ul className="muted" style={{ paddingLeft: 18 }}>
            {result.sources.map(source => (
              <li key={source.name}>{source.status === "active" ? "✓" : "✗"} {source.name}{source.error ? ` — ${source.error}` : ""}</li>
            ))}
          </ul>
          {result.excluded.length > 0 && (
            <details className="muted" style={{ marginTop: 12 }}>
              <summary style={{ cursor: "pointer" }}>Show filtered-out events</summary>
              <ul style={{ paddingLeft: 18 }}>
                {result.excluded.map(event => (
                  <li key={`${event.title}-${event.startDate}`}>{event.title} — <i>{event.reason}</i></li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
