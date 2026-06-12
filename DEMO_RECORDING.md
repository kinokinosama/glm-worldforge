# Demo Recording Guide / 演示视频录制指南

Target length: 3-5 minutes.

## Before Recording / 录制前准备

1. Start the app:

   ```bash
   npm run dev
   ```

2. Open:

   ```text
   http://localhost:5173
   ```

3. Keep a terminal ready with:

   ```bash
   npm run demo:trace
   npm run demo:proof
   ```

4. Optional real GLM-5.1 / Ark check, only if you have a valid key:

   ```powershell
   $env:AI_PROVIDER="volcengine-ark"
   $env:ARK_API_KEY="your_valid_ark_key"
   $env:ARK_BASE_URL="https://ark.cn-beijing.volces.com/api/coding/v3"
   $env:ARK_MODEL="glm-5.1"
   npm run glm:check
   npm run demo:trace:glm
   ```

Do not show private keys or API keys on screen.

## Recording Script / 录制脚本

### 0:00-0:30 Intro

Say:

> This is GLM WorldForge, or 智铸世界, a Web3 long-horizon agent for the Z.AI AI-Powered 3D World Builder direction. It turns one natural-language brief into a playable 3D game world, validates the gameplay loop, and produces Web3 proof.

Action:

- Show the README title.
- Switch to the Web UI.
- Point out `Replay Showcase` and `GLM Live`.

### 0:30-1:20 Agent Run

Action:

1. Keep `Replay Showcase` selected for stable recording.
2. Click `Run Replay Showcase`.
3. Show the Agent Timeline events:
   - Task Decomposition
   - GLM World Plan
   - Playable World Builder
   - Validation Passed
   - World Package Hash
   - Chain Delivery
   - Delivery

Say:

> Replay Showcase uses a stable recorded GLM-style long-horizon trace, but it still goes through the same parser, verifier, renderer, hash, and Web3 proof pipeline. GLM Live is available when Z.AI or Volcengine Ark credentials are configured.

### 1:20-2:40 Play the World

Action:

1. Click the 3D world to enter first-person mode.
2. Move the mouse to show natural first-person look.
3. Use `WASD` to move.
4. Press `Space` to jump.
5. Hold `Shift` while moving to sprint.
6. Collect `NFT Shard Alpha`.
7. Show the HUD changing from gate locked to gate unlocked.
8. Avoid or intentionally approach the patrol once to show hazard reset.
9. Reach the final registry altar.

Say:

> This proves the output is not just a static 3D scene. The Agent generated a first-person playable world with mouse look, movement, jump, sprint, objectives, gates, collectibles, hazards, and an end condition.

### 2:40-3:40 Web3 Proof and Trace

Action:

Run or show:

```bash
npm run demo:trace
npm run demo:proof
```

Open:

- `submission/sample-long-horizon-trace.json`
- `submission/local-chain-proof.json`

Point out:

- run id
- event list
- world hash
- contract address
- transaction hash
- world id
- on-chain world record

### 3:40-4:30 Architecture and Safety

Action:

- Show README architecture section.
- Show the safety boundary section.

Say:

> GLM-5.1 is the planner and structured world generator. The local Agent tools then validate, repair, render, hash, and register the world package. API keys and private keys stay backend-only. The default demo uses replay and local-chain proof for stable judging.

### 4:30-5:00 Closing

Action:

- Show `SUBMISSION.md` checklist and `PROPOSAL.md`.

Say:

> The repo includes the runnable demo, proposal, trace evidence, local-chain proof, visual screenshot, safety boundaries, and team information.

## Recommended Recording Settings / 推荐录制设置

- Resolution: 1920x1080
- FPS: 30
- Audio: microphone on
- Hide browser bookmarks and private terminals
- Do not display `.env`, API keys, private keys, or wallet private keys
