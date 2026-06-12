import type { AgentRun, TraceEvent } from "../shared/world-schema";

const apiBase = import.meta.env.VITE_API_BASE ?? "/api";

export const defaultPrompt =
  "生成一个赛博遗迹探索关卡，包含入口、能量门、敌人巡逻、NFT 碎片收集与终点祭坛。";

export interface HealthStatus {
  ok: boolean;
  name: string;
  provider: string;
  model: string;
  replayReady: boolean;
  realtimeConfigured: boolean;
  chainWriteConfigured: boolean;
  requiredForRealMode: string[];
  requiredForChainWrite: string[];
}

export async function getHealth(): Promise<HealthStatus> {
  const response = await fetch(`${apiBase}/health`);
  if (!response.ok) {
    throw new Error(await response.text());
  }
  return response.json() as Promise<HealthStatus>;
}

export async function runAgent(prompt: string, mode: "replay" | "real"): Promise<AgentRun> {
  const response = await fetch(`${apiBase}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, mode })
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json() as Promise<AgentRun>;
}

export function streamAgent(
  prompt: string,
  mode: "replay" | "real",
  handlers: {
    onTrace: (event: TraceEvent) => void;
    onDone: (run: AgentRun) => void;
    onError: (error: Error) => void;
  }
) {
  const params = new URLSearchParams({ prompt, mode });
  const source = new EventSource(`${apiBase}/run/stream?${params.toString()}`);
  let finished = false;

  source.addEventListener("trace", (event) => {
    handlers.onTrace(JSON.parse((event as MessageEvent).data) as TraceEvent);
  });
  source.addEventListener("done", (event) => {
    finished = true;
    handlers.onDone(JSON.parse((event as MessageEvent).data) as AgentRun);
    source.close();
  });
  source.addEventListener("error", () => {
    if (finished || source.readyState === EventSource.CLOSED) {
      return;
    }
    handlers.onError(new Error("Agent stream failed. Check the server logs for details."));
    source.close();
  });

  return () => {
    finished = true;
    source.close();
  };
}
