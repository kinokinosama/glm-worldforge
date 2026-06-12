import "dotenv/config";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDir = path.resolve(process.cwd(), "submission");
const outputFile = path.join(outputDir, "glm-connection-check.json");

function redact(value: string | undefined) {
  if (!value) return "not-configured";
  return `${value.slice(0, 4)}...${value.slice(-4)}`;
}

const provider = process.env.AI_PROVIDER ?? (process.env.ARK_API_KEY ? "volcengine-ark" : "zai");
const baseUrl =
  provider === "volcengine-ark"
    ? (process.env.ARK_BASE_URL ?? "https://ark.cn-beijing.volces.com/api/coding/v3")
    : (process.env.ZAI_BASE_URL ?? "https://api.z.ai/api/paas/v4");
const model = provider === "volcengine-ark" ? process.env.ARK_MODEL : (process.env.ZAI_MODEL ?? "glm-5.1");
const apiKey = provider === "volcengine-ark" ? process.env.ARK_API_KEY : process.env.ZAI_API_KEY;

await mkdir(outputDir, { recursive: true });

if (!apiKey) {
  const result = {
    ok: false,
    status: "missing_key",
    provider,
    model,
    baseUrl,
    checkedAt: new Date().toISOString(),
    message: provider === "volcengine-ark" ? "ARK_API_KEY is not configured." : "ZAI_API_KEY is not configured."
  };
  await writeFile(outputFile, JSON.stringify(result, null, 2), "utf8");
  console.error(`GLM check failed: ${result.message}`);
  process.exit(1);
}

if (!model) {
  const result = {
    ok: false,
    status: "missing_model",
    provider,
    model: "not-configured",
    baseUrl,
    checkedAt: new Date().toISOString(),
    message: provider === "volcengine-ark" ? "ARK_MODEL is required. Use the endpoint/model id from the Ark console." : "Model is not configured."
  };
  await writeFile(outputFile, JSON.stringify(result, null, 2), "utf8");
  console.error(`GLM check failed: ${result.message}`);
  process.exit(1);
}

const requestBody: Record<string, unknown> = {
  model,
  messages: [
    { role: "system", content: "Return JSON only. Do not use markdown." },
    { role: "user", content: "Return {\"ok\":true,\"project\":\"GLM WorldForge\"}." }
  ],
  temperature: 0.1
};
if (provider !== "volcengine-ark") {
  requestBody.response_format = { type: "json_object" };
}

const response = await fetch(`${baseUrl}/chat/completions`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify(requestBody)
});

const bodyText = await response.text();
const result = {
  ok: response.ok,
  httpStatus: response.status,
  provider,
  model,
  baseUrl,
  keyFingerprint: redact(apiKey),
  checkedAt: new Date().toISOString(),
  responsePreview: bodyText.slice(0, 500)
};

await writeFile(outputFile, JSON.stringify(result, null, 2), "utf8");

if (!response.ok) {
  console.error(`GLM check failed with HTTP ${response.status}. Details written to ${outputFile}`);
  process.exit(1);
}

console.log(`GLM check passed. Details written to ${outputFile}`);
