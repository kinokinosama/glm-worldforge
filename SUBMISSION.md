# GLM WorldForge Submission Guide

## Project

- Name: **GLM WorldForge**
- Chinese name: **智铸世界**
- Track: Z.AI Web3 x Long-Horizon Task
- Direction: 02 AI-Powered 3D World Builder
- One-line intro: A GLM-5.1 driven Agent that turns one natural-language brief into a playable Web3 3D game world, validates and repairs the gameplay loop, and records traceable Web3 delivery proof.

## Judging Evidence Map

| Requirement | Evidence |
| --- | --- |
| Project name and intro | `README.md`, this file |
| GitHub README with background, setup, features, architecture, APIs/SDKs/AI tools | `README.md` |
| Runnable demo | `npm install`, `npm run dev`, then open `http://localhost:5173` |
| 3-5 minute demo script | `README.md`, `DEMO_RECORDING.md`, this file |
| Proposal | `PROPOSAL.md` |
| Long-horizon Agent trace | `submission/sample-long-horizon-trace.json` |
| Real GLM/Ark trace | `submission/real-glm-long-horizon-trace.json`, `submission/glm-connection-check.json` |
| Web3/local-chain evidence | `submission/local-chain-proof.json`, `contracts/WorldRegistry.sol` |
| Visual proof | `submission/visual-check.png` |
| Team info | Team section below |
| Safety boundaries | `README.md`, `src/server/chain.ts`, readiness chips in UI |

## Demo Flow, 3-5 Minutes

1. Introduce the project: GLM WorldForge / 智铸世界.
2. Explain the problem: Web3 game worlds need a full production chain, not a single static generation.
3. Show the prompt in the Web console.
4. Run `Replay Showcase` to demonstrate stable end-to-end execution.
5. Walk through the Agent Timeline:
   - Task Decomposition / 任务拆解
   - Replay GLM World Plan or real GLM-5.1 generation
   - Playable World Builder / 可玩世界构建
   - Validation Passed / 验证通过
   - World Package Hash / 世界包哈希
   - Chain Delivery Dry Run / 链上交付预演
   - Delivery / 最终交付
6. Play the generated world:
   - Click the 3D canvas to enter first-person mode.
   - Look around with the mouse.
   - Move with WASD or arrow keys.
   - Press Space to jump.
   - Hold Shift to sprint.
   - Collect NFT Shard Alpha.
   - Unlock the energy gate.
   - Avoid the patrol hazard.
   - Reach the final registry altar.
7. Show Web3 evidence:
   - `submission/local-chain-proof.json`
   - contract address
   - transaction hash
   - world id
   - scene/world hash
8. Show trace evidence:
   - `submission/sample-long-horizon-trace.json`
9. Explain real GLM-5.1 mode:
   - Configure Z.AI or Volcengine Ark keys in `.env`.
   - Switch UI to `GLM Live`.
   - The backend calls the provider through `src/server/glm-client.ts`.

Demo video link: `TODO: Demo video link`

## Submission Checklist

- [x] Project name and one-line intro
- [x] GitHub README
- [x] Installation and run commands
- [x] Core features
- [x] Technical architecture
- [x] API / SDK / AI tool disclosure
- [x] Demo script
- [x] Demo recording guide
- [x] Proposal document
- [x] Long-horizon task trace
- [x] Local-chain Web3 proof
- [x] Safety and compliance boundaries
- [x] Team information
- [x] Real GLM-5.1/Ark trace using Volcengine Coding Plan `glm-5.1`
- [ ] Demo video link
- [ ] Optional public testnet contract address and transaction hash

## Web3 Evidence

Default evidence uses a reproducible local Hardhat chain proof.

Generate:

```bash
npm run demo:proof
```

Evidence file:

```text
submission/local-chain-proof.json
```

The proof includes:

- `contractAddress`
- `transactionHash`
- `worldId`
- `sceneHash`
- `metadataURI`
- `onChainWorld`

Public testnet evidence is optional and should only be added after a real deployment. Do not fake a public testnet address or transaction hash.

## Long-Horizon Trace Evidence

Generate replay trace:

```bash
npm run demo:trace
```

Evidence file:

```text
submission/sample-long-horizon-trace.json
```

Real GLM-5.1 / Ark Coding Plan trace:

```bash
npm run glm:check
npm run demo:trace:glm
```

This writes:

```text
submission/glm-connection-check.json
submission/real-glm-long-horizon-trace.json
```

The checked-in connection proof redacts the key fingerprint and does not expose the full API key.

## Team

- Team size: 1
- Member: 黄传杰
- Role: Founder / Full-stack & Agent Developer
- ETH Wallet: `0xca769425B60B122f91309F74583ad58C8c64d65F`
- Contact: WeChat `chuanjiehuang`

## Safety Boundaries

- Default demo runs in Replay Showcase and local-chain proof mode.
- Replay Showcase does not require API keys and does not broadcast public-chain transactions.
- GLM Live requires backend-only API keys.
- Testnet writes require explicit RPC, private key, chain id, and contract address configuration.
- Private keys are backend-only and are never sent to the browser.
- No real assets or user funds are required for the default demo.
