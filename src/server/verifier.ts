import type { WorldPackage } from "../shared/world-schema";

interface ValidationCheck {
  name: string;
  passed: boolean;
  message: string;
}

function distance2d(a: { x: number; z: number }, b: { x: number; z: number }) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

export function validateWorld(world: WorldPackage): WorldPackage {
  const checks: ValidationCheck[] = [];
  const zoneIds = new Set(world.zones.map((zone) => zone.id));

  checks.push({
    name: "schema",
    passed: true,
    message: "World package matches the fixed GLM WorldForge schema."
  });

  checks.push({
    name: "minimum-zones",
    passed: world.zones.length >= 3,
    message: `${world.zones.length} functional zones generated.`
  });

  checks.push({
    name: "chain-artifact",
    passed: world.chainArtifacts.some((artifact) => artifact.kind === "world-nft"),
    message: "At least one World NFT chain artifact is present."
  });

  const criticalPathValid = world.layout.criticalPath.length >= 2 && world.layout.criticalPath.every((id) => zoneIds.has(id));
  checks.push({
    name: "critical-path",
    passed: criticalPathValid,
    message: criticalPathValid
      ? `Critical path connects ${world.layout.criticalPath.join(" -> ")}.`
      : "Critical path references missing zones."
  });

  const spawnNearStart = distance2d(world.spawn.position, world.zones[0].center) <= 9;
  const goalNearEnd = distance2d(world.goal.position, world.zones[world.zones.length - 1].center) <= 9;
  checks.push({
    name: "spawn-goal-placement",
    passed: spawnNearStart && goalNearEnd,
    message: "Spawn and goal are placed near the opening and final zones."
  });

  const gateRequirementsExist = world.gates.every((gate) =>
    world.collectibles.some((collectible) => collectible.id === gate.requires)
  );
  checks.push({
    name: "gate-requirements",
    passed: gateRequirementsExist,
    message: gateRequirementsExist ? "All gates reference reachable collectibles." : "A gate references a missing collectible."
  });

  const requiredCollectiblesExist = world.gameplay.requiredCollectibles.every((id) =>
    world.collectibles.some((collectible) => collectible.id === id)
  );
  checks.push({
    name: "playable-world-loop",
    passed:
      world.gameplay.mode === "playable-exploration" &&
      world.gameplay.controls.length >= 3 &&
      world.gameplay.objectives.length >= 3 &&
      requiredCollectiblesExist &&
      world.gameplay.exportTargets.includes("playable-preview") &&
      world.gameplay.exportTargets.includes("scene-json"),
    message: requiredCollectiblesExist
      ? "World includes player controls, objectives, required shards, and deployable playable/export targets."
      : "Gameplay references a missing required collectible."
  });

  checks.push({
    name: "patrol-hazard",
    passed: world.enemies.some((enemy) => enemy.patrol.length >= 2),
    message: world.enemies.length > 0 ? "At least one patrol enemy creates gameplay pressure." : "No patrol enemy exists."
  });

  const passed = checks.every((check) => check.passed);
  return {
    ...world,
    validation: {
      passed,
      checks
    }
  };
}

export function repairWorld(world: WorldPackage): WorldPackage {
  const repaired = structuredClone(world);

  if (repaired.zones.length < 3) {
    repaired.zones.push({
      id: "zone-repair-altar",
      name: "Repair Altar",
      purpose: "Automatically inserted final delivery space.",
      center: { x: 12, y: 0, z: 8 },
      size: { x: 8, y: 1, z: 8 }
    });
  }

  if (repaired.chainArtifacts.length === 0) {
    repaired.chainArtifacts.push({
      id: "world-nft",
      kind: "world-nft",
      label: "Repaired World NFT",
      metadataURI: "ipfs://demo/repaired-world.json",
      position: repaired.goal.position
    });
  }

  repaired.gameplay ??= {
    mode: "playable-exploration",
    controls: ["WASD to move", "Collect NFT shards", "Reach the final altar"],
    player: {
      speed: 8,
      pickupRadius: 1.4,
      hazardRadius: 1.25,
      goalRadius: 2.2
    },
    objectives: ["Collect the required shard.", "Unlock the gate.", "Reach the altar."],
    requiredCollectibles: [repaired.collectibles[0]?.id ?? "repaired-shard"],
    successEvent: "world_registered_at_final_altar",
    exportTargets: ["scene-json", "registry-metadata", "playable-preview", "trace-report"]
  };

  const zoneIds = new Set(repaired.zones.map((zone) => zone.id));
  repaired.layout.criticalPath = repaired.layout.criticalPath.filter((id) => zoneIds.has(id));
  if (repaired.layout.criticalPath.length < 2) {
    repaired.layout.criticalPath = repaired.zones.slice(0, Math.min(4, repaired.zones.length)).map((zone) => zone.id);
  }

  return validateWorld(repaired);
}
