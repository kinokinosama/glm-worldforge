# GLM WorldForge / 智铸世界

**One-line intro:** GLM WorldForge is a GLM-5.1 driven long-horizon agent that turns one natural-language brief into a playable Web3 3D game world, validates and repairs the gameplay loop, and records traceable Web3 delivery proof.

**一句话简介：** 智铸世界是一个由 GLM-5.1 驱动的 Web3 长程 Agent。它能从一句自然语言需求出发，生成可玩的 3D 游戏世界，完成玩法验证、自动修复、世界包交付与链上证明。

Demo video: `TODO: Demo video link`

Local demo URL after running: `http://localhost:5173`

## Background / 项目背景

This project is built for the Z.AI Web3 x Long-Horizon Task track, direction 02: **AI-Powered 3D World Builder**.

Most AI 3D demos stop at a model, an image, or a static scene. Web3 games and virtual worlds need a longer workflow: world planning, playable layout, interactive objects, validation, repair, exportable assets, and on-chain proof. GLM WorldForge demonstrates that full loop.

本项目面向 Z.AI Web3 x Long-Horizon Task 赛道，选择方向二 **AI-Powered 3D World Builder**。重点不是“生成一个模型”，而是让 Agent 从需求理解、空间规划、可玩 3D 世界构建、玩法验证、修复迭代、世界包导出到链上证明完成完整生产链路。

## Core Features / 核心功能

- Natural-language to playable world: generate a cyber-ruin first-person Web3 game world from one brief.
- Replay Showcase: default stable judging path with a polished GLM-style long-horizon trace.
- GLM Live mode: optional real `glm-5.1` call through Z.AI or Volcengine Ark OpenAI-compatible APIs.
- Playable loop: mouse look, WASD movement, Space jump, Shift sprint, NFT shard pickup, locked energy gate, patrol hazard, final registry altar.
- Agent Timeline: plan, tool call, validation, repair, deploy preparation, delivery.
- Web3 proof: `WorldRegistry` records world package hash, metadata URI, creator, and timestamp.
- Submission evidence: replay trace, real GLM/Ark trace, local-chain proof, and visual screenshot.

## Architecture / 技术架构

```text
User Brief
  -> React Web Console
  -> Express Agent API + SSE Timeline
  -> GLM-5.1 Planner or Replay Showcase Planner
  -> World Schema Parser
  -> Gameplay Verifier + Repair
  -> React Three Fiber First-Person World
  -> SHA-256 World Package Hash
  -> Solidity WorldRegistry Proof
  -> Trace / Proof / Screenshot Artifacts
```

Main modules:

- `src/client`: Vite React UI, Agent Timeline, first-person React Three Fiber world, HUD, delivery panel.
- `src/server`: Express API, GLM/replay planner, gameplay verifier, trace recorder, Web3 delivery helper.
- `src/shared`: world package schema shared by frontend, backend, and tests.
- `contracts/WorldRegistry.sol`: Solidity registry contract for world package proof.
- `submission`: trace, proof, and visual-check artifacts.

## APIs, SDKs, AI Tools / API、SDK 与 AI 工具

- GLM-5.1 through Z.AI API: `https://api.z.ai/api/paas/v4/chat/completions`
- GLM-5.1 through Volcengine Ark Coding Plan: `https://ark.cn-beijing.volces.com/api/coding/v3`
- React + Vite: frontend application.
- Three.js / React Three Fiber / Drei: procedural first-person 3D world rendering.
- Express: backend Agent API and SSE event stream.
- Zod: structured world package validation.
- Hardhat + Solidity: local-chain contract proof and contract tests.
- viem: optional backend Web3 registration helper.
- Playwright: browser-level visual verification.

## Install and Run / 安装与运行

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Default judging flow:

1. Keep `Replay Showcase` selected.
2. Click `Run Replay Showcase`.
3. Watch the Agent Timeline.
4. Click the 3D world to enter first-person mode.
5. Use mouse look, `WASD`, `Space`, and `Shift`.
6. Collect `NFT Shard Alpha`, unlock the energy gate, avoid the patrol enemy, and reach the final registry altar.

## Real GLM-5.1 / Ark Mode / 真实模型模式

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Z.AI mode:

```ini
AI_PROVIDER=zai
ZAI_API_KEY=your_key
ZAI_BASE_URL=https://api.z.ai/api/paas/v4
ZAI_MODEL=glm-5.1
```

Volcengine Ark Coding Plan mode:

```ini
AI_PROVIDER=volcengine-ark
ARK_API_KEY=your_ark_key
ARK_BASE_URL=https://ark.cn-beijing.volces.com/api/coding/v3
ARK_MODEL=glm-5.1
```

For Ark Coding Plan, use the Coding Plan OpenAI-compatible base URL above. Do not use `https://ark.cn-beijing.volces.com/api/v3` for Coding Plan demos.

GLM integration location:

- `src/server/glm-client.ts`

The model provider produces the structured playable world package. The local Agent tools validate, repair, render, hash, register/dry-run, and record the result.

Check connectivity:

```bash
npm run glm:check
```

Generate a real GLM/Ark long-horizon trace:

```bash
npm run demo:trace:glm
```

Outputs:

- `submission/glm-connection-check.json`
- `submission/real-glm-long-horizon-trace.json`

## Web3 Proof / 链上证明

Compile and test the contract:

```bash
npm run compile:contracts
npm run test:contracts
```

Generate reproducible local-chain proof:

```bash
npm run demo:proof
```

Output:

- `submission/local-chain-proof.json`

Public testnet registration is optional. Configure these backend-only values before any testnet write:

```ini
RPC_URL=
CHAIN_ID=
WORLD_REGISTRY_ADDRESS=
DEPLOYER_PRIVATE_KEY=
```

No public-chain transaction is sent unless all required values are explicitly configured.

## Demo Video Script / 3-5 分钟演示脚本

See [`DEMO_RECORDING.md`](./DEMO_RECORDING.md).

1. Introduce GLM WorldForge / 智铸世界 and the Z.AI AI-Powered 3D World Builder direction.
2. Show the prompt: generate a playable cyber-ruin Web3 game world with NFT shards, an energy gate, patrol enemy, final registry altar, and on-chain proof.
3. Run `Replay Showcase` to show stable long-horizon execution.
4. Walk through the Agent Timeline: planning, GLM-style world package generation, playable world builder, validation, world hash, Web3 proof, delivery.
5. Play the world in first-person mode: mouse look, move, jump, sprint, collect shard, unlock gate, avoid patrol, reach altar.
6. Show delivery panel and generated world package JSON.
7. Show `submission/sample-long-horizon-trace.json` and `submission/local-chain-proof.json`.
8. Explain that switching to `GLM Live` uses real GLM-5.1 through Z.AI or Volcengine Ark when configured.

## Submission Artifacts / 提交材料

- `README.md`: project background, setup, core features, architecture, APIs/SDKs/AI tools, safety boundaries.
- `PROPOSAL.md`: problem, solution, target users, technical implementation, current status, roadmap.
- `DEMO_RECORDING.md`: 3-5 minute recording script and safety notes.
- `SUBMISSION.md`: judging checklist, demo flow, evidence map, team information.
- `submission/sample-long-horizon-trace.json`: recorded replay Agent trace.
- `submission/real-glm-long-horizon-trace.json`: real Volcengine Ark Coding Plan `glm-5.1` run trace.
- `submission/glm-connection-check.json`: redacted connectivity proof.
- `submission/local-chain-proof.json`: reproducible local-chain contract proof.
- `submission/visual-check.png`: browser screenshot proving the first-person playable 3D world rendered.
- `contracts/WorldRegistry.sol`: Web3 registry contract.

## Team / 团队信息

- Member: 黄传杰
- Role: Founder / Full-stack & Agent Developer
- ETH Wallet: `0xca769425B60B122f91309F74583ad58C8c64d65F`
- Contact: WeChat `chuanjiehuang`

## Compliance and Safety / 合规与安全边界

- This project is a Hackathon prototype and uses test/local-chain environments by default.
- Replay Showcase never broadcasts public-chain transactions and does not require API keys.
- GLM Live requires backend-only API keys.
- Private keys are never sent to the browser.
- Testnet writes require explicit `RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `CHAIN_ID`, and `WORLD_REGISTRY_ADDRESS`.
- If GLM output fails schema parsing or gameplay validation, the Agent enters a repair step.
- No real assets or user funds are required for the default demo.

## Verification / 验证

```bash
npm test
npm run test:contracts
npm run build
npm run check:visual
npm run demo:trace
npm run demo:proof
```
