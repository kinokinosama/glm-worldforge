import "dotenv/config";
import cors from "cors";
import express from "express";
import { runWorldForgeAgent, type AgentMode } from "./agent";
import { defaultPrompt } from "./replay-world";

const app = express();
const port = Number(process.env.PORT ?? 8787);

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_request, response) => {
  const hasRegistryAddress = Boolean(process.env.WORLD_REGISTRY_ADDRESS);
  const hasRpc = Boolean(process.env.RPC_URL);
  const hasPrivateKey = Boolean(process.env.DEPLOYER_PRIVATE_KEY);
  const provider = process.env.AI_PROVIDER ?? (process.env.ARK_API_KEY ? "volcengine-ark" : "zai");

  response.json({
    ok: true,
    name: "glm-worldforge",
    provider,
    model: provider === "volcengine-ark" ? (process.env.ARK_MODEL ?? "not-configured") : (process.env.ZAI_MODEL ?? "glm-5.1"),
    replayReady: true,
    realtimeConfigured: Boolean(process.env.ZAI_API_KEY || (process.env.ARK_API_KEY && process.env.ARK_MODEL)),
    chainWriteConfigured: hasRegistryAddress && hasRpc && hasPrivateKey,
    requiredForRealMode: provider === "volcengine-ark" ? ["ARK_API_KEY", "ARK_MODEL"] : ["ZAI_API_KEY"],
    requiredForChainWrite: ["WORLD_REGISTRY_ADDRESS", "RPC_URL", "DEPLOYER_PRIVATE_KEY"]
  });
});

app.post("/api/run", async (request, response) => {
  const prompt = typeof request.body?.prompt === "string" && request.body.prompt.trim() ? request.body.prompt.trim() : defaultPrompt;
  const mode: AgentMode = request.body?.mode === "real" ? "real" : "replay";
  const run = await runWorldForgeAgent({ prompt, mode });
  response.status(run.status === "failed" ? 500 : 200).json(run);
});

app.get("/api/run/stream", async (request, response) => {
  const prompt = typeof request.query.prompt === "string" && request.query.prompt.trim() ? request.query.prompt.trim() : defaultPrompt;
  const mode: AgentMode = request.query.mode === "real" ? "real" : "replay";

  response.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive"
  });

  const send = (event: string, data: unknown) => {
    response.write(`event: ${event}\n`);
    response.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    const run = await runWorldForgeAgent({
      prompt,
      mode,
      onEvent: (event) => send("trace", event)
    });
    send("done", run);
  } catch (error) {
    send("error", { message: error instanceof Error ? error.message : String(error) });
  } finally {
    response.end();
  }
});

app.listen(port, () => {
  console.log(`GLM WorldForge agent API listening on http://localhost:${port}`);
});
