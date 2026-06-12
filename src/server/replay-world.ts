import type { WorldPackage } from "../shared/world-schema";

export const defaultPrompt =
  "Generate a playable cyber-ruin Web3 game world with an entrance plaza, fractured data bridge, shard vault, locked energy gate, patrol enemy, NFT shard collection, final registry altar, exportable scene package, and on-chain world proof.";

export function createReplayWorld(prompt = defaultPrompt): WorldPackage {
  return {
    theme: "cyber-ruins",
    layout: {
      name: "Neon Shatter Nexus / 霓虹裂隙中枢",
      summary:
        "A replay-stable first-person Web3 game world: the player spawns in a neon ruin, crosses a fractured bridge, collects NFT Shard Alpha, unlocks the energy gate, avoids a sentinel patrol, and delivers the world package at the registry altar.",
      gridSize: { width: 42, depth: 34 },
      criticalPath: ["zone-entry", "zone-bridge", "zone-vault", "zone-gate", "zone-altar"]
    },
    zones: [
      {
        id: "zone-entry",
        name: "Entry Plaza / 入口广场",
        purpose: "Player spawn, readable landmark silhouettes, and safe control onboarding.",
        center: { x: -15, y: 0, z: 10 },
        size: { x: 11, y: 1, z: 9 }
      },
      {
        id: "zone-bridge",
        name: "Fractured Data Bridge / 断裂数据桥",
        purpose: "Forward route with rails, jumpable gaps, and sentinel patrol exposure.",
        center: { x: -3, y: 0, z: 4 },
        size: { x: 15, y: 1, z: 6 }
      },
      {
        id: "zone-vault",
        name: "NFT Shard Vault / NFT 碎片圣库",
        purpose: "Chain artifact pickup room that powers the energy gate.",
        center: { x: 8, y: 0, z: -6 },
        size: { x: 12, y: 1, z: 10 }
      },
      {
        id: "zone-gate",
        name: "Shard Gate / 碎片能量门",
        purpose: "Readable lock state between shard vault and registry altar.",
        center: { x: 12, y: 0, z: 2 },
        size: { x: 7, y: 1, z: 8 }
      },
      {
        id: "zone-altar",
        name: "Registry Altar / 链上祭坛",
        purpose: "Completion endpoint where the generated world is registered as a proof package.",
        center: { x: 17, y: 0, z: 10 },
        size: { x: 10, y: 1, z: 9 }
      }
    ],
    spawn: {
      id: "spawn",
      position: { x: -18, y: 0.4, z: 10 }
    },
    goal: {
      id: "goal",
      label: "World Registry Altar",
      position: { x: 18, y: 0.8, z: 10 }
    },
    objects: [
      {
        id: "entry-platform",
        kind: "platform",
        label: "Spawn platform",
        position: { x: -15, y: -0.16, z: 10 },
        scale: { x: 11, y: 0.32, z: 9 },
        color: "#151f2e"
      },
      {
        id: "entry-left-wall",
        kind: "wall",
        label: "Broken plaza wall",
        position: { x: -18.8, y: 1.05, z: 5.2 },
        scale: { x: 5.4, y: 2.1, z: 0.32 },
        color: "#263140"
      },
      {
        id: "entry-right-wall",
        kind: "wall",
        label: "Broken plaza wall",
        position: { x: -12.2, y: 1.05, z: 14.7 },
        scale: { x: 5.6, y: 2.1, z: 0.32 },
        color: "#263140"
      },
      {
        id: "spawn-arch-left",
        kind: "pillar",
        label: "Spawn neon arch left",
        position: { x: -16.2, y: 1.75, z: 7.25 },
        scale: { x: 0.75, y: 3.5, z: 0.75 },
        color: "#16f2d1"
      },
      {
        id: "spawn-arch-right",
        kind: "pillar",
        label: "Spawn neon arch right",
        position: { x: -16.2, y: 1.75, z: 12.75 },
        scale: { x: 0.75, y: 3.5, z: 0.75 },
        color: "#16f2d1"
      },
      {
        id: "spawn-arch-top",
        kind: "wall",
        label: "Spawn neon arch top",
        position: { x: -16.2, y: 3.48, z: 10 },
        scale: { x: 0.5, y: 0.28, z: 5.8 },
        color: "#16f2d1"
      },
      {
        id: "entry-path-light-a",
        kind: "wall",
        label: "Entry path light",
        position: { x: -14.2, y: 0.08, z: 8.2 },
        scale: { x: 4.8, y: 0.08, z: 0.18 },
        color: "#ffcc66"
      },
      {
        id: "entry-path-light-b",
        kind: "wall",
        label: "Entry path light",
        position: { x: -14.2, y: 0.08, z: 11.8 },
        scale: { x: 4.8, y: 0.08, z: 0.18 },
        color: "#ffcc66"
      },
      {
        id: "data-bridge-a",
        kind: "bridge",
        label: "Fractured data bridge A",
        position: { x: -7.5, y: 0, z: 4.7 },
        scale: { x: 7.4, y: 0.26, z: 2.8 },
        color: "#243a58"
      },
      {
        id: "data-bridge-b",
        kind: "bridge",
        label: "Fractured data bridge B",
        position: { x: -0.2, y: 0.02, z: 3.3 },
        scale: { x: 6.4, y: 0.28, z: 2.6 },
        color: "#2a4767"
      },
      {
        id: "bridge-left-rail",
        kind: "wall",
        label: "Neon bridge rail",
        position: { x: -3.8, y: 0.55, z: 1.45 },
        scale: { x: 12.4, y: 0.24, z: 0.2 },
        color: "#16f2d1"
      },
      {
        id: "bridge-right-rail",
        kind: "wall",
        label: "Neon bridge rail",
        position: { x: -3.8, y: 0.55, z: 6.25 },
        scale: { x: 12.4, y: 0.24, z: 0.2 },
        color: "#16f2d1"
      },
      {
        id: "vault-platform",
        kind: "platform",
        label: "Shard vault platform",
        position: { x: 8, y: -0.12, z: -6 },
        scale: { x: 12, y: 0.34, z: 10 },
        color: "#1e2638"
      },
      {
        id: "vault-back-wall",
        kind: "wall",
        label: "Vault data wall",
        position: { x: 8, y: 1.35, z: -11.1 },
        scale: { x: 11.5, y: 2.7, z: 0.3 },
        color: "#342344"
      },
      {
        id: "vault-left-relay",
        kind: "terminal",
        label: "Shard metadata relay",
        position: { x: 4.1, y: 0.7, z: -8.7 },
        scale: { x: 1.35, y: 1.4, z: 0.65 },
        color: "#ff4fd8"
      },
      {
        id: "vault-right-relay",
        kind: "terminal",
        label: "Gate signature relay",
        position: { x: 11.8, y: 0.7, z: -8.2 },
        scale: { x: 1.35, y: 1.4, z: 0.65 },
        color: "#16f2d1"
      },
      {
        id: "energy-gate",
        kind: "portal",
        label: "Shard-locked energy gate",
        position: { x: 12, y: 1.65, z: 2 },
        scale: { x: 0.42, y: 3.3, z: 5.2 },
        color: "#16f2d1"
      },
      {
        id: "gate-left-pylon",
        kind: "pillar",
        label: "Gate pylon",
        position: { x: 12, y: 1.7, z: -0.85 },
        scale: { x: 0.9, y: 3.4, z: 0.9 },
        color: "#16f2d1"
      },
      {
        id: "gate-right-pylon",
        kind: "pillar",
        label: "Gate pylon",
        position: { x: 12, y: 1.7, z: 4.85 },
        scale: { x: 0.9, y: 3.4, z: 0.9 },
        color: "#16f2d1"
      },
      {
        id: "altar-platform",
        kind: "platform",
        label: "Final altar platform",
        position: { x: 17, y: -0.12, z: 10 },
        scale: { x: 10, y: 0.34, z: 9 },
        color: "#202236"
      },
      {
        id: "final-altar",
        kind: "altar",
        label: "World NFT registry altar",
        position: { x: 18, y: 0.72, z: 10 },
        scale: { x: 2.6, y: 1.35, z: 2.6 },
        color: "#ffcc66"
      },
      {
        id: "altar-ring-left",
        kind: "pillar",
        label: "Registry light tower",
        position: { x: 14.5, y: 1.9, z: 6.8 },
        scale: { x: 0.9, y: 3.8, z: 0.9 },
        color: "#ffcc66"
      },
      {
        id: "altar-ring-right",
        kind: "pillar",
        label: "Registry light tower",
        position: { x: 20.3, y: 1.9, z: 13.1 },
        scale: { x: 0.9, y: 3.8, z: 0.9 },
        color: "#ffcc66"
      },
      {
        id: "ruin-pillar-a",
        kind: "pillar",
        label: "Ancient neon pillar",
        position: { x: -19, y: 1.7, z: 13.5 },
        scale: { x: 1, y: 3.4, z: 1 },
        color: "#8ab4f8"
      },
      {
        id: "ruin-pillar-b",
        kind: "pillar",
        label: "Ancient neon pillar",
        position: { x: -11.2, y: 1.6, z: 5.7 },
        scale: { x: 0.9, y: 3.2, z: 0.9 },
        color: "#8ab4f8"
      },
      {
        id: "ruin-pillar-c",
        kind: "pillar",
        label: "Shard vault obelisk",
        position: { x: 13.2, y: 1.8, z: -3.6 },
        scale: { x: 0.95, y: 3.6, z: 0.95 },
        color: "#ff4fd8"
      },
      {
        id: "route-beacon-a",
        kind: "terminal",
        label: "Route beacon",
        position: { x: -9.2, y: 0.45, z: 7.9 },
        scale: { x: 0.55, y: 0.9, z: 0.55 },
        color: "#ffcc66"
      },
      {
        id: "route-beacon-b",
        kind: "terminal",
        label: "Route beacon",
        position: { x: 4.1, y: 0.45, z: 2.2 },
        scale: { x: 0.55, y: 0.9, z: 0.55 },
        color: "#ffcc66"
      }
    ],
    collectibles: [
      {
        id: "nft-shard-alpha",
        label: "NFT Shard Alpha",
        position: { x: 8.1, y: 1.15, z: -6.2 },
        tokenHint: "Required shard. Unlocks the energy gate and binds the scene hash to world metadata."
      },
      {
        id: "nft-shard-beta",
        label: "NFT Shard Beta",
        position: { x: -1.6, y: 1.0, z: 4.2 },
        tokenHint: "Optional route proof collectible for the bridge traversal."
      },
      {
        id: "nft-shard-gamma",
        label: "NFT Shard Gamma",
        position: { x: 16.2, y: 1.05, z: 7.2 },
        tokenHint: "Optional completion collectible near the registry altar."
      }
    ],
    enemies: [
      {
        id: "sentinel-01",
        label: "Relic Sentinel",
        position: { x: -2.5, y: 0.8, z: 3.8 },
        patrol: [
          { x: -6.8, y: 0.82, z: 2.2 },
          { x: 2.5, y: 0.82, z: 5.5 },
          { x: 5.8, y: 0.82, z: 2.4 },
          { x: -6.8, y: 0.82, z: 2.2 }
        ]
      }
    ],
    gates: [
      {
        id: "gate-shard-lock",
        label: "Shard Energy Gate",
        position: { x: 12, y: 1.65, z: 2 },
        requires: "nft-shard-alpha",
        opensToZoneId: "zone-altar"
      }
    ],
    chainArtifacts: [
      {
        id: "world-nft",
        kind: "world-nft",
        label: "Neon Shatter Nexus World NFT",
        metadataURI: "ipfs://demo/neon-shatter-nexus.json",
        position: { x: 18, y: 1.9, z: 10 }
      },
      {
        id: "alpha-fragment-proof",
        kind: "fragment",
        label: "NFT Shard Alpha Proof",
        metadataURI: "ipfs://demo/neon-shatter-nexus-alpha-fragment.json",
        position: { x: 8.1, y: 1.9, z: -6.2 }
      }
    ],
    gameplay: {
      mode: "playable-exploration",
      controls: ["Mouse look", "WASD or arrow keys to move", "Space to jump", "Shift to sprint", "Collect glowing NFT shards", "Unlock the energy gate", "Reach the final altar"],
      player: {
        speed: 7.6,
        pickupRadius: 1.45,
        hazardRadius: 1.2,
        goalRadius: 2.25
      },
      objectives: [
        "Start at Entry Plaza and learn first-person movement.",
        "Cross the Fractured Data Bridge while avoiding the Relic Sentinel patrol.",
        "Enter the NFT Shard Vault and collect NFT Shard Alpha.",
        "Return through the Shard Energy Gate after it unlocks.",
        "Reach the World Registry Altar to complete the Web3 world delivery."
      ],
      requiredCollectibles: ["nft-shard-alpha"],
      successEvent: "world_registered_at_final_altar",
      exportTargets: ["scene-json", "registry-metadata", "playable-preview", "trace-report"]
    },
    metadata: {
      prompt,
      creator: "GLM WorldForge Agent",
      model: "glm-5.1",
      generatedAt: new Date("2026-06-11T08:00:00.000Z").toISOString(),
      version: "1.0"
    }
  };
}
