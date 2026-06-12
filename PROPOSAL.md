# GLM WorldForge Proposal / 智铸世界项目说明

## 1. Problem / 问题

Web3 games, NFT worlds, virtual galleries, and DAO spaces need more than one generated image or one static 3D model. A usable world needs spatial planning, gameplay objects, interaction rules, validation, repair, exportable scene data, traceable production records, and Web3 proof.

Current AI demos often stop at a single generation step. That does not match the long-horizon workflow required by real Web3 world production.

Web3 游戏、NFT 世界、虚拟展馆和 DAO 空间需要的不只是单张图或单个 3D 模型，而是从空间规划、玩法对象、交互规则、校验修复、可导出世界包到链上证明的完整生产链路。

## 2. Solution / 解决方案

GLM WorldForge uses GLM-5.1 as the planning and structured generation core of a long-horizon Agent.

The Agent converts a natural-language world brief into a structured playable world package, then executes tools to:

1. build the world schema
2. validate playable-world constraints
3. repair invalid output
4. render a first-person 3D world
5. compute a stable world package hash
6. register or dry-run the world proof through a Solidity contract
7. produce trace and proof artifacts for review

智铸世界使用 GLM-5.1 作为长程 Agent 的规划与结构化生成核心。Agent 会把自然语言需求转成可执行的 playable world package，并继续完成校验、修复、渲染、哈希、链上证明和交付记录。

## 3. Target Users / 目标用户

- Web3 game developers who need fast playable world prototypes.
- NFT and virtual-space creators who need deployable interactive spaces.
- Hackathon teams that need to turn an idea into a runnable Web3 demo quickly.
- DAO/community builders exploring virtual event spaces or token-gated worlds.

## 4. Technical Implementation / 技术实现

```text
Brief
  -> GLM-5.1 or Replay Showcase Planner
  -> Structured World Package
  -> Schema Parser
  -> Gameplay Verifier
  -> Repair Step
  -> Playable Three.js World
  -> World Package Hash
  -> WorldRegistry Contract Proof
  -> Trace / Proof / Screenshot
```

The world package contains theme, layout, zones, spawn, goal, objects, collectibles, enemies, gates, chain artifacts, gameplay controls, objectives, validation, and metadata.

The playable loop supports mouse look, WASD movement, Space jump, Shift sprint, NFT shard pickup, locked energy gate, patrol hazard, final registry altar, and HUD state.

`WorldRegistry.sol` stores creator, world package hash, metadata URI, and creation timestamp. The default evidence uses a reproducible local Hardhat chain proof. Public testnet deployment is supported when credentials are configured.

## 5. Current Completion / 当前完成度

Completed:

- runnable Vite/React Web demo
- Express Agent API with SSE timeline
- Replay Showcase long-horizon execution
- real GLM-5.1 API integration path through Z.AI or Volcengine Ark
- structured world package schema
- first-person playable 3D world loop
- gameplay validation and repair
- Solidity `WorldRegistry`
- local-chain proof generation
- sample long-horizon trace
- Playwright visual verification
- GitHub submission documents

Evidence:

- `submission/sample-long-horizon-trace.json`
- `submission/real-glm-long-horizon-trace.json`
- `submission/glm-connection-check.json`
- `submission/local-chain-proof.json`
- `submission/visual-check.png`
- `DEMO_RECORDING.md`

## 6. Roadmap / 后续计划

- Replace the Demo video placeholder with the final 3-5 minute recording link.
- Deploy `WorldRegistry` to Sepolia or Polygon Amoy and add public transaction links.
- Support more world themes beyond cyber-ruins.
- Export generated worlds to glTF or a game-engine-friendly format.
- Add richer gameplay validation, such as pathfinding and collision checks.
- Add multi-agent collaboration: planner, designer, verifier, chain operator, and documentation agent.
- Add Agent wallet policy controls for safer automated chain operations.

## 7. Compliance and Safety / 合规与安全

- Default demo uses Replay Showcase and local-chain proof.
- No real funds or real user assets are required.
- API keys and private keys are backend-only environment variables.
- Public-chain writes are disabled unless explicitly configured.
- Third-party tools and AI APIs are disclosed in `README.md`.
