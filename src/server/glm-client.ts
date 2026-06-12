import { parseWorldPackage, type WorldPackage } from "../shared/world-schema";
import { createReplayWorld } from "./replay-world";
import { normalizeWorldPackage } from "./world-normalizer";

const systemPrompt = `You are GLM WorldForge, a long-horizon Web3 game level building agent.
Return only valid JSON matching this schema concept:
theme cyber-ruins; layout with name, summary, gridSize, criticalPath; zones; spawn; goal; objects; collectibles; enemies; gates; chainArtifacts; gameplay; metadata.
The result must be a playable 3D game world, not a static scene.
Gameplay must include mode playable-exploration, controls, player speed/pickupRadius/hazardRadius/goalRadius, objectives, requiredCollectibles, successEvent, and exportTargets.
The world must include at least three zones, one World NFT chain artifact, a critical path from spawn to goal, a collectible-gated energy gate, one patrol enemy, and a deployable scene package.`;

function extractJson(text: string) {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    return trimmed;
  }

  const match = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (match) {
    return match[1].trim();
  }

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) {
    return trimmed.slice(start, end + 1);
  }

  throw new Error("GLM response did not include a JSON object.");
}

export async function requestGlmWorld(prompt: string): Promise<WorldPackage> {
  const provider = process.env.AI_PROVIDER ?? (process.env.ARK_API_KEY ? "volcengine-ark" : "zai");
  const apiKey = provider === "volcengine-ark" ? process.env.ARK_API_KEY : process.env.ZAI_API_KEY;
  if (!apiKey) {
    throw new Error(
      provider === "volcengine-ark"
        ? "ARK_API_KEY is not configured. Use replay mode or set ARK_API_KEY and ARK_MODEL for Volcengine Ark mode."
        : "ZAI_API_KEY is not configured. Use replay mode or set the key for real GLM-5.1 mode."
    );
  }

  const baseUrl =
    provider === "volcengine-ark"
      ? (process.env.ARK_BASE_URL ?? "https://ark.cn-beijing.volces.com/api/coding/v3")
      : (process.env.ZAI_BASE_URL ?? "https://api.z.ai/api/paas/v4");
  const model = provider === "volcengine-ark" ? process.env.ARK_MODEL : (process.env.ZAI_MODEL ?? "glm-5.1");
  if (!model) {
    throw new Error("ARK_MODEL is required for Volcengine Ark. Use the endpoint/model id from the Ark console.");
  }
  const requestBody: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: prompt }
    ],
    temperature: 0.3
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

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${provider} request failed: ${response.status} ${detail}`);
  }

  const body = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = body.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("GLM-5.1 response did not contain message content.");
  }

  const parsed = JSON.parse(extractJson(content));
  try {
    return parseWorldPackage(parsed);
  } catch (error) {
    if (provider === "volcengine-ark") {
      return normalizeWorldPackage(parsed, prompt);
    }
    throw error;
  }
}

export async function repairWithGlm(prompt: string, error: string): Promise<WorldPackage> {
  const repairPrompt = `${prompt}

Previous structured output failed validation with this error:
${error}

Regenerate a complete corrected world package.`;
  return requestGlmWorld(repairPrompt);
}

export function requestReplayWorld(prompt: string): WorldPackage {
  return createReplayWorld(prompt);
}
