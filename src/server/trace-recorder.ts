import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { AgentRun, TraceEvent } from "../shared/world-schema";

export class TraceRecorder {
  private events: TraceEvent[] = [];

  constructor(
    private readonly runId: string,
    private readonly mode: AgentRun["mode"],
    private readonly prompt: string
  ) {}

  event(type: TraceEvent["type"], title: string, detail: string, payload?: unknown): TraceEvent {
    const item: TraceEvent = {
      id: `${this.events.length + 1}`.padStart(2, "0"),
      type,
      title,
      detail,
      timestamp: new Date().toISOString(),
      payload
    };
    this.events.push(item);
    return item;
  }

  snapshot(status: AgentRun["status"]): AgentRun {
    return {
      runId: this.runId,
      mode: this.mode,
      prompt: this.prompt,
      status,
      events: [...this.events]
    };
  }

  getEvents() {
    return [...this.events];
  }

  async save(run: AgentRun) {
    const outDir = path.resolve(process.cwd(), "reports", "generated");
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, `${this.runId}.trace.json`), JSON.stringify(run, null, 2), "utf8");
  }
}
