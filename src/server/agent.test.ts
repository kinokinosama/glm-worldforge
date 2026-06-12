import { describe, expect, it } from "vitest";
import { runWorldForgeAgent } from "./agent";
import { defaultPrompt } from "./replay-world";
import { parseWorldPackage } from "../shared/world-schema";
import { repairWorld, validateWorld } from "./verifier";

describe("GLM WorldForge agent", () => {
  it("replays a complete long-horizon run without ZAI_API_KEY", async () => {
    const run = await runWorldForgeAgent({ prompt: defaultPrompt, mode: "replay" });

    expect(run.status).toBe("completed");
    expect(run.mode).toBe("replay");
    expect(run.world?.validation?.passed).toBe(true);
    expect(run.world?.gameplay.mode).toBe("playable-exploration");
    expect(run.world?.gameplay.exportTargets).toContain("playable-preview");
    expect(run.delivery?.sceneHash).toMatch(/^0x[0-9a-f]{64}$/);
    expect(run.events.map((event) => event.type)).toEqual(
      expect.arrayContaining(["plan", "tool_call", "validation", "deploy", "delivery"])
    );
  });

  it("validates and repairs a world package", () => {
    const valid = parseWorldPackage({
      theme: "cyber-ruins",
      layout: {
        name: "Tiny Circuit",
        summary: "A minimal but valid circuit.",
        gridSize: { width: 10, depth: 10 },
        criticalPath: ["a", "b", "c"]
      },
      zones: [
        { id: "a", name: "A", purpose: "Spawn", center: { x: 0, y: 0, z: 0 }, size: { x: 3, y: 1, z: 3 } },
        { id: "b", name: "B", purpose: "Middle", center: { x: 3, y: 0, z: 0 }, size: { x: 3, y: 1, z: 3 } },
        { id: "c", name: "C", purpose: "Goal", center: { x: 6, y: 0, z: 0 }, size: { x: 3, y: 1, z: 3 } }
      ],
      spawn: { id: "spawn", position: { x: 0, y: 0, z: 0 } },
      goal: { id: "goal", label: "Goal", position: { x: 6, y: 0, z: 0 } },
      objects: [
        {
          id: "platform",
          kind: "platform",
          label: "Platform",
          position: { x: 0, y: 0, z: 0 },
          scale: { x: 1, y: 1, z: 1 },
          color: "#123456"
        }
      ],
      collectibles: [{ id: "shard", label: "Shard", position: { x: 2, y: 0, z: 0 }, tokenHint: "Gate key" }],
      enemies: [
        {
          id: "sentinel",
          label: "Sentinel",
          position: { x: 3, y: 0, z: 1 },
          patrol: [
            { x: 2, y: 0, z: 1 },
            { x: 4, y: 0, z: 1 }
          ]
        }
      ],
      gates: [{ id: "gate", label: "Gate", position: { x: 4, y: 0, z: 0 }, requires: "shard", opensToZoneId: "c" }],
      chainArtifacts: [
        {
          id: "world-nft",
          kind: "world-nft",
          label: "World NFT",
          metadataURI: "ipfs://demo/tiny.json",
          position: { x: 6, y: 0, z: 0 }
        }
      ],
      gameplay: {
        mode: "playable-exploration",
        controls: ["WASD to move", "Collect shard", "Reach goal"],
        player: {
          speed: 8,
          pickupRadius: 1.4,
          hazardRadius: 1.25,
          goalRadius: 2.2
        },
        objectives: ["Collect shard", "Unlock gate", "Reach goal"],
        requiredCollectibles: ["shard"],
        successEvent: "world_registered_at_final_altar",
        exportTargets: ["scene-json", "registry-metadata", "playable-preview", "trace-report"]
      },
      metadata: {
        prompt: "tiny",
        creator: "test",
        model: "glm-5.1",
        generatedAt: new Date().toISOString(),
        version: "1.0"
      }
    });

    expect(validateWorld(valid).validation?.passed).toBe(true);
    expect(repairWorld({ ...valid, layout: { ...valid.layout, criticalPath: ["missing"] } }).validation?.passed).toBe(true);
  });
});
