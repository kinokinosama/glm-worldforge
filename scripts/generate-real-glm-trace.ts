import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { runWorldForgeAgent } from "../src/server/agent";
import { defaultPrompt } from "../src/server/replay-world";

const outputDir = path.resolve(process.cwd(), "submission");
const outputFile = path.join(outputDir, "real-glm-long-horizon-trace.json");
const failedOutputFile = path.join(outputDir, "real-glm-long-horizon-trace.failed.json");

await mkdir(outputDir, { recursive: true });

const provider = process.env.AI_PROVIDER ?? (process.env.ARK_API_KEY ? "volcengine-ark" : "zai");
const hasProviderCredentials =
  provider === "volcengine-ark" ? Boolean(process.env.ARK_API_KEY && process.env.ARK_MODEL) : Boolean(process.env.ZAI_API_KEY);

if (!hasProviderCredentials) {
  const failure = {
    status: "missing_key",
    provider,
    message:
      provider === "volcengine-ark"
        ? "ARK_API_KEY and ARK_MODEL are required to generate a real Ark/GLM trace."
        : "ZAI_API_KEY is required to generate a real GLM-5.1 trace.",
    generatedAt: new Date().toISOString()
  };
  await writeFile(failedOutputFile, JSON.stringify(failure, null, 2), "utf8");
  console.error(failure.message);
  process.exit(1);
}

const run = await runWorldForgeAgent({ prompt: defaultPrompt, mode: "real" });

if (run.status !== "completed") {
  await writeFile(failedOutputFile, JSON.stringify(run, null, 2), "utf8");
  console.error(`Real GLM trace failed. Details written to ${failedOutputFile}`);
  process.exit(1);
}

await writeFile(outputFile, JSON.stringify(run, null, 2), "utf8");

console.log(`Real GLM trace written to ${outputFile}`);
console.log(`Run ${run.runId}: ${run.status}, ${run.events.length} events, hash ${run.delivery?.sceneHash}`);
