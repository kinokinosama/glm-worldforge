import { Activity, Box, CheckCircle2, CirclePlay, DatabaseZap, FileJson, Gamepad2, RadioTower, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { AgentRun, TraceEvent } from "../shared/world-schema";
import { defaultPrompt, getHealth, streamAgent, type HealthStatus } from "./api";
import { WorldScene } from "./WorldScene";

interface GameStatus {
  collected: string[];
  gateUnlocked: boolean;
  completed: boolean;
  hazard: boolean;
  airborne: boolean;
  sprinting: boolean;
  message: string;
  playerPosition: { x: number; z: number };
}

function eventIcon(type: TraceEvent["type"]) {
  if (type === "validation") return <CheckCircle2 size={16} />;
  if (type === "deploy") return <DatabaseZap size={16} />;
  if (type === "delivery") return <ShieldCheck size={16} />;
  if (type === "tool_call") return <Activity size={16} />;
  return <RadioTower size={16} />;
}

function modeLabel(mode: "replay" | "real") {
  return mode === "replay" ? "Replay Showcase" : "GLM Live";
}

export function App() {
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [mode, setMode] = useState<"replay" | "real">("replay");
  const [running, setRunning] = useState(false);
  const [events, setEvents] = useState<TraceEvent[]>([]);
  const [run, setRun] = useState<AgentRun | null>(null);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [gameStatus, setGameStatus] = useState<GameStatus | null>(null);
  const worldJson = useMemo(() => JSON.stringify(run?.world ?? null, null, 2), [run?.world]);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch(() => setHealth(null));
  }, []);

  const start = () => {
    setRunning(true);
    setEvents([]);
    setRun(null);
    setGameStatus(null);
    streamAgent(prompt, mode, {
      onTrace: (event) => setEvents((items) => [...items, event]),
      onDone: (doneRun) => {
        setRun(doneRun);
        setEvents(doneRun.events);
        setRunning(false);
      },
      onError: (error) => {
        setEvents((items) => [
          ...items,
          {
            id: "error",
            type: "error",
            title: "Stream error",
            detail: error.message,
            timestamp: new Date().toISOString()
          }
        ]);
        setRunning(false);
      }
    });
  };

  const gameplayHint = gameStatus?.completed
    ? "World delivered. Registry proof is ready."
    : gameStatus?.gateUnlocked
      ? "Gate unlocked. Push to the registry altar."
      : run?.world
        ? gameStatus?.message ?? "Collect NFT Shard Alpha to unlock the gate."
        : "Run Replay Showcase to generate the playable world.";

  return (
    <main className="app-shell">
      <section className="control-band">
        <div className="brand-block">
          <div className="brand-mark">
            <Box size={22} />
          </div>
          <div>
            <h1>GLM WorldForge</h1>
            <p>智铸世界 · GLM-5.1 long-horizon agent for playable Web3 game worlds</p>
          </div>
        </div>
        <div className="mode-toggle" aria-label="Agent mode">
          <button className={mode === "replay" ? "active" : ""} onClick={() => setMode("replay")} type="button">
            Replay Showcase
          </button>
          <button className={mode === "real" ? "active" : ""} onClick={() => setMode("real")} type="button">
            GLM Live
          </button>
        </div>
        <div className="readiness" aria-label="Runtime readiness">
          <span className="ready">Replay stable</span>
          <span className={health?.realtimeConfigured ? "ready" : "pending"}>Ark GLM {health?.realtimeConfigured ? "ready" : "optional"}</span>
          <span className={health?.chainWriteConfigured ? "ready" : "pending"}>
            Chain write {health?.chainWriteConfigured ? "ready" : "dry-run"}
          </span>
        </div>
      </section>

      <section className="workspace">
        <aside className="left-pane">
          <div className="showcase-badge">
            <Sparkles size={15} />
            Judging path: Replay first, GLM Live optional
          </div>
          <label htmlFor="prompt">World Brief / 世界需求</label>
          <textarea id="prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} />
          <button className="run-button" disabled={running} onClick={start} type="button">
            <CirclePlay size={18} />
            {running ? `${modeLabel(mode)} running...` : `Run ${modeLabel(mode)}`}
          </button>

          <div className="stat-grid">
            <div>
              <strong>{run?.world?.zones.length ?? "-"}</strong>
              <span>Zones</span>
            </div>
            <div>
              <strong>{run?.world?.objects.length ?? "-"}</strong>
              <span>3D assets</span>
            </div>
            <div>
              <strong>{run?.world?.collectibles.length ?? "-"}</strong>
              <span>NFT shards</span>
            </div>
          </div>

          <div className="play-panel">
            <h2>
              <Gamepad2 size={16} />
              Playable Loop / 可玩闭环
            </h2>
            <p className="play-state">{gameplayHint}</p>
            {run?.world && (
              <ul>
                {run.world.gameplay.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="controls-panel">
            <h2>Controls / 操作</h2>
            <div>
              <kbd>Mouse</kbd>
              <span>Look</span>
            </div>
            <div>
              <kbd>WASD</kbd>
              <span>Move</span>
            </div>
            <div>
              <kbd>Space</kbd>
              <span>Jump</span>
            </div>
            <div>
              <kbd>Shift</kbd>
              <span>Sprint</span>
            </div>
          </div>

          <div className="boundary">
            <h2>Safety Boundary / 安全边界</h2>
            <p>
              Replay mode is deterministic and never broadcasts transactions. GLM Live uses backend-only Ark API keys. Testnet writes require backend RPC, private key, and explicit configuration.
            </p>
          </div>
        </aside>

        <section className="scene-pane">
          <WorldScene world={run?.world} onGameStatus={setGameStatus} />
        </section>

        <aside className="right-pane">
          <section className="timeline">
            <h2>Agent Timeline / 长程执行记录</h2>
            <div className="events">
              {events.length === 0 ? (
                <p className="empty">Run Replay Showcase to see planning, tool calls, validation, repair, deploy preparation, and delivery.</p>
              ) : (
                events.map((event) => (
                  <article key={`${event.id}-${event.timestamp}`} className={`event ${event.type}`}>
                    <div className="event-icon">{eventIcon(event.type)}</div>
                    <div>
                      <div className="event-title">{event.title}</div>
                      <p>{event.detail}</p>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </aside>
      </section>

      <section className="delivery-band">
        <article>
          <h2>Delivery / 最终交付</h2>
          <dl>
            <dt>Status</dt>
            <dd>{run?.status ?? "not started"}</dd>
            <dt>Scene Hash</dt>
            <dd>{run?.delivery?.sceneHash ?? "-"}</dd>
            <dt>Network</dt>
            <dd>{run?.delivery?.network ?? "-"}</dd>
            <dt>Tx Hash</dt>
            <dd>{run?.delivery?.transactionHash ?? "-"}</dd>
            <dt>Game State</dt>
            <dd>{gameStatus?.completed ? "completed" : gameStatus?.gateUnlocked ? "gate unlocked" : run?.world ? "playable" : "-"}</dd>
            <dt>Exports</dt>
            <dd>{run?.world?.gameplay.exportTargets.join(", ") ?? "-"}</dd>
          </dl>
        </article>
        <article className="json-panel">
          <h2>
            <FileJson size={17} />
            World Package JSON
          </h2>
          <pre>{worldJson}</pre>
        </article>
      </section>
    </main>
  );
}
