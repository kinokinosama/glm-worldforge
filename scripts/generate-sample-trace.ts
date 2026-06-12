import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { runWorldForgeAgent } from "../src/server/agent";
import { defaultPrompt } from "../src/server/replay-world";

const outputDir = path.resolve(process.cwd(), "submission");
const outputFile = path.join(outputDir, "sample-long-horizon-trace.json");

const run = await runWorldForgeAgent({ prompt: defaultPrompt, mode: "replay" });
await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, JSON.stringify(run, null, 2), "utf8");

console.log(`Sample trace written to ${outputFile}`);
console.log(`Run ${run.runId}: ${run.status}, ${run.events.length} events, hash ${run.delivery?.sceneHash}`);
