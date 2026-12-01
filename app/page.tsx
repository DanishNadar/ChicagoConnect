import { RunExport } from "@/components/run-export";

export const metadata = { title:"Chicago Connect · Event export" };

export default function Home() {
  return (
    <main className="shell page" style={{ maxWidth: 760 }}>
      <span className="eyebrow">Event extraction workflow</span>
      <h1>Export Chicago events</h1>
      <p className="muted">
        Scans every configured public source live, extracts and classifies upcoming events, and downloads
        the same <code>chicago-connect-events-YYYY-MM-DD.xlsx</code> workbook produced by <code>npm run export:events</code>
        (a &ldquo;Networking events&rdquo; sheet plus an &ldquo;Export information&rdquo; sheet).
      </p>
      <RunExport />
    </main>
  );
}
