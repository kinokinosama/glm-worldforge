import type { WorldPackage } from "../shared/world-schema";
import { parseWorldPackage } from "../shared/world-schema";
import { createReplayWorld } from "./replay-world";

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

function asString(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function asNumber(value: unknown, fallback: number) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function mergeTextArray(value: unknown, fallback: string[]) {
  if (Array.isArray(value)) {
    const items = value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
    return items.length ? items : fallback;
  }
  if (typeof value === "string" && value.trim()) {
    return [value];
  }
  return fallback;
}

export function normalizeWorldPackage(value: unknown, prompt: string): WorldPackage {
  const base = createReplayWorld(prompt);
  const input = asRecord(value);
  const layout = asRecord(input.layout);
  const gameplay = asRecord(input.gameplay);
  const metadata = asRecord(input.metadata);

  const normalized: WorldPackage = {
    ...base,
    layout: {
      ...base.layout,
      name: asString(layout.name ?? input.name, base.layout.name),
      summary: asString(layout.summary ?? input.summary ?? input.description, base.layout.summary),
      gridSize: {
        width: asNumber(asRecord(layout.gridSize).width, base.layout.gridSize.width),
        depth: asNumber(asRecord(layout.gridSize).depth, base.layout.gridSize.depth)
      },
      criticalPath: mergeTextArray(layout.criticalPath, base.layout.criticalPath)
    },
    gameplay: {
      ...base.gameplay,
      controls: mergeTextArray(gameplay.controls, base.gameplay.controls),
      objectives: mergeTextArray(gameplay.objectives, base.gameplay.objectives),
      requiredCollectibles: mergeTextArray(gameplay.requiredCollectibles, base.gameplay.requiredCollectibles),
      successEvent: asString(gameplay.successEvent, base.gameplay.successEvent),
      exportTargets: base.gameplay.exportTargets
    },
    metadata: {
      prompt,
      creator: asString(metadata.creator, "GLM WorldForge Agent"),
      model: asString(metadata.model, process.env.ARK_MODEL ?? process.env.ZAI_MODEL ?? "glm-5.1"),
      generatedAt: new Date().toISOString(),
      version: "1.0"
    }
  };

  return parseWorldPackage(normalized);
}
