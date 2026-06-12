import { z } from "zod";

export const Vec3Schema = z.object({
  x: z.number(),
  y: z.number(),
  z: z.number()
});

export const ZoneSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  purpose: z.string().min(1),
  center: Vec3Schema,
  size: Vec3Schema
});

export const WorldObjectSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["ruin", "platform", "wall", "pillar", "bridge", "terminal", "altar", "portal"]),
  label: z.string().min(1),
  position: Vec3Schema,
  scale: Vec3Schema,
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/)
});

export const CollectibleSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  position: Vec3Schema,
  tokenHint: z.string().min(1)
});

export const EnemySchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  position: Vec3Schema,
  patrol: z.array(Vec3Schema).min(2)
});

export const GateSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  position: Vec3Schema,
  requires: z.string().min(1),
  opensToZoneId: z.string().min(1)
});

export const ChainArtifactSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["world-nft", "fragment", "achievement"]),
  label: z.string().min(1),
  metadataURI: z.string().min(1),
  position: Vec3Schema
});

export const GameplaySchema = z.object({
  mode: z.literal("playable-exploration"),
  controls: z.array(z.string().min(1)).min(3),
  player: z.object({
    speed: z.number().positive(),
    pickupRadius: z.number().positive(),
    hazardRadius: z.number().positive(),
    goalRadius: z.number().positive()
  }),
  objectives: z.array(z.string().min(1)).min(3),
  requiredCollectibles: z.array(z.string().min(1)).min(1),
  successEvent: z.string().min(1),
  exportTargets: z.array(z.enum(["scene-json", "registry-metadata", "playable-preview", "trace-report"])).min(3)
});

export const ValidationSchema = z.object({
  passed: z.boolean(),
  checks: z.array(
    z.object({
      name: z.string(),
      passed: z.boolean(),
      message: z.string()
    })
  )
});

export const WorldPackageSchema = z.object({
  theme: z.literal("cyber-ruins"),
  layout: z.object({
    name: z.string().min(1),
    summary: z.string().min(1),
    gridSize: z.object({
      width: z.number().positive(),
      depth: z.number().positive()
    }),
    criticalPath: z.array(z.string().min(1)).min(2)
  }),
  zones: z.array(ZoneSchema).min(3),
  spawn: z.object({
    id: z.literal("spawn"),
    position: Vec3Schema
  }),
  goal: z.object({
    id: z.literal("goal"),
    label: z.string().min(1),
    position: Vec3Schema
  }),
  objects: z.array(WorldObjectSchema).min(1),
  collectibles: z.array(CollectibleSchema).min(1),
  enemies: z.array(EnemySchema),
  gates: z.array(GateSchema),
  chainArtifacts: z.array(ChainArtifactSchema).min(1),
  gameplay: GameplaySchema,
  validation: ValidationSchema.optional(),
  metadata: z.object({
    prompt: z.string().min(1),
    creator: z.string().default("GLM WorldForge Agent"),
    model: z.string().default("glm-5.1"),
    generatedAt: z.string().datetime(),
    version: z.literal("1.0")
  })
});

export const TraceEventSchema = z.object({
  id: z.string(),
  type: z.enum(["plan", "tool_call", "validation", "repair", "deploy", "delivery", "error"]),
  title: z.string(),
  detail: z.string(),
  timestamp: z.string().datetime(),
  payload: z.unknown().optional()
});

export const AgentRunSchema = z.object({
  runId: z.string(),
  mode: z.enum(["replay", "real"]),
  prompt: z.string(),
  status: z.enum(["running", "completed", "failed"]),
  events: z.array(TraceEventSchema),
  world: WorldPackageSchema.optional(),
  delivery: z
    .object({
      sceneHash: z.string(),
      metadataURI: z.string(),
      network: z.string(),
      contractAddress: z.string().optional(),
      transactionHash: z.string().optional(),
      safetyBoundary: z.string()
    })
    .optional()
});

export type Vec3 = z.infer<typeof Vec3Schema>;
export type WorldPackage = z.infer<typeof WorldPackageSchema>;
export type TraceEvent = z.infer<typeof TraceEventSchema>;
export type AgentRun = z.infer<typeof AgentRunSchema>;

export function parseWorldPackage(value: unknown): WorldPackage {
  return WorldPackageSchema.parse(value);
}
