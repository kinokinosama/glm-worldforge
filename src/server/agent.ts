import { randomUUID } from "node:crypto";
import type { AgentRun, TraceEvent, WorldPackage } from "../shared/world-schema";
import { parseWorldPackage } from "../shared/world-schema";
import { defaultChainRegistrar, type ChainRegistrar } from "./chain";
import { requestGlmWorld, repairWithGlm, requestReplayWorld } from "./glm-client";
import { sha256Hex } from "./hash";
import { TraceRecorder } from "./trace-recorder";
import { repairWorld, validateWorld } from "./verifier";

export type AgentMode = "replay" | "real";

export interface RunAgentOptions {
  prompt: string;
  mode: AgentMode;
  onEvent?: (event: TraceEvent) => void;
  chainRegistrar?: ChainRegistrar;
}

function emit(recorder: TraceRecorder, onEvent: RunAgentOptions["onEvent"], event: TraceEvent) {
  onEvent?.(event);
  return event;
}

export async function runWorldForgeAgent({
  prompt,
  mode,
  onEvent,
  chainRegistrar = defaultChainRegistrar
}: RunAgentOptions): Promise<AgentRun> {
  const runId = `run-${randomUUID().slice(0, 8)}`;
  const recorder = new TraceRecorder(runId, mode, prompt);

  try {
    emit(
      recorder,
      onEvent,
      recorder.event(
        "plan",
        "Task Decomposition / 任务拆解",
        "The agent will plan a playable cyber-ruin world, generate schema JSON, verify the game loop, repair if needed, prepare Web3 delivery, and record the trace.",
        {
          steps: [
            "plan",
            "generate_playable_world",
            "build_gameplay_objects",
            "validate_game_loop",
            "repair_if_needed",
            "hash_world_package",
            "register_or_dry_run",
            "deliver"
          ]
        }
      )
    );

    emit(
      recorder,
      onEvent,
      recorder.event(
        "tool_call",
        mode === "real" ? "GLM-5.1 Playable World Generation" : "Replay GLM World Plan",
        mode === "real"
          ? "Calling GLM-5.1 through the configured OpenAI-compatible provider to produce a structured playable world package."
          : "Loading a recorded GLM-style world package, then executing the same verifier, builder, hash, and Web3 delivery tools."
      )
    );

    let world: WorldPackage;
    try {
      world = mode === "real" ? await requestGlmWorld(prompt) : requestReplayWorld(prompt);
      world = parseWorldPackage(world);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      emit(recorder, onEvent, recorder.event("repair", "Structured Repair / 结构化修复", detail));
      world = mode === "real" ? await repairWithGlm(prompt, detail) : repairWorld(requestReplayWorld(prompt));
    }

    emit(
      recorder,
      onEvent,
      recorder.event(
        "tool_call",
        "Playable World Builder / 可玩世界构建",
        "Converted the structured world package into procedural Three.js gameplay objects, objectives, gates, collectibles, patrol hazards, and export targets.",
        {
          zones: world.zones.length,
          objects: world.objects.length,
          objectives: world.gameplay.objectives.length,
          requiredCollectibles: world.gameplay.requiredCollectibles
        }
      )
    );

    world = validateWorld(world);
    emit(
      recorder,
      onEvent,
      recorder.event(
        "validation",
        world.validation?.passed ? "Validation Passed / 验证通过" : "Validation Failed / 验证失败",
        world.validation?.checks.map((check) => `${check.passed ? "PASS" : "FAIL"} ${check.name}: ${check.message}`).join("\n") ??
          "No validation checks returned.",
        world.validation
      )
    );

    if (!world.validation?.passed) {
      emit(
        recorder,
        onEvent,
        recorder.event("repair", "Auto Repair / 自动修复", "Verifier found blocking issues; applying deterministic repair pass.")
      );
      world = repairWorld(world);
    }

    const sceneHash = sha256Hex(world);
    const metadataURI = world.chainArtifacts[0]?.metadataURI ?? `ipfs://demo/${sceneHash.slice(2)}.json`;
    emit(
      recorder,
      onEvent,
      recorder.event("tool_call", "World Package Hash / 世界包哈希", "Generated a stable SHA-256 hash for chain registration.", {
        sceneHash,
        metadataURI
      })
    );

    const chain = await chainRegistrar({ sceneHash, metadataURI });
    emit(
      recorder,
      onEvent,
      recorder.event(
        "deploy",
        chain.network === "replay/local-dry-run" ? "Chain Delivery Dry Run / 链上交付预演" : "Chain Registration / 链上注册完成",
        chain.network === "replay/local-dry-run"
          ? "No wallet/RPC was configured, so the agent produced a deterministic dry-run proof for stable demo replay."
          : `Playable world package registered on ${chain.network}.`,
        chain
      )
    );

    const run: AgentRun = {
      ...recorder.snapshot("completed"),
      world,
      delivery: {
        sceneHash,
        metadataURI,
        ...chain
      }
    };

    emit(
      recorder,
      onEvent,
      recorder.event("delivery", "Delivery / 最终交付", "Playable world package, validation report, trace, and Web3 proof are ready.", {
        sceneHash,
        worldName: world.layout.name,
        successEvent: world.gameplay.successEvent
      })
    );
    run.events = recorder.getEvents();
    await recorder.save(run);
    return run;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    emit(recorder, onEvent, recorder.event("error", "Agent run failed", detail));
    const failedRun = recorder.snapshot("failed");
    await recorder.save(failedRun);
    return failedRun;
  }
}
