"use client";
import { Download, Play } from "lucide-react";
import { useState } from "react";

type Source = { name: string; status: "active" | "degraded"; error: string | null };
type Result = { filename: string; events: number; sources: Source[]; url: string };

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
      if (!response.ok) {
        const body = await response.json().catch(() => ({ error: `Request failed (${response.status})` }));
        throw new Error(body.error);
      }
      const filename = response.headers.get("x-export-filename") ?? "chicago-connect-events.xlsx";
      const sources = JSON.parse(decodeURIComponent(response.headers.get("x-export-sources") ?? "%5B%5D")) as Source[];
      const url = URL.createObjectURL(await response.blob());
      setResult({ filename, events: Number(response.headers.get("x-export-events") ?? 0), sources, url });
      const link = document.createElement("a");
      link.href = url; link.download = filename; link.click();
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
          <p><b>{result.events}</b> events extracted.</p>
          <a className="button secondary" href={result.url} download={result.filename} style={{ display: "inline-block", margin: "8px 0 16px" }}>
            <Download size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />Download {result.filename}
          </a>
          <ul className="muted" style={{ paddingLeft: 18 }}>
            {result.sources.map(source => (
              <li key={source.name}>{source.status === "active" ? "✓" : "✗"} {source.name}{source.error ? ` — ${source.error}` : ""}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
