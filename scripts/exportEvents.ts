import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { runExportWorkflow } from "../lib/export-workflow";

async function main() {
  const result = await runExportWorkflow("npm run export:events");
  const outputDir = path.join(process.cwd(), "exports");
  await mkdir(outputDir, { recursive:true });
  const output = path.join(outputDir, result.filename);
  await writeFile(output, result.workbook);
  console.log(JSON.stringify({ output, events:result.events, excluded:result.excluded.map(event => `${event.title} (${event.reason})`), sources:result.sources.filter(source => source.status === "active").map(source => source.name) }, null, 2));
}

main().catch(error => { console.error(error); process.exitCode = 1; });
