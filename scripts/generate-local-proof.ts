import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import hre from "hardhat";
import { runWorldForgeAgent } from "../src/server/agent";
import { defaultPrompt } from "../src/server/replay-world";

interface HardhatEthersRuntime {
  ethers: {
    getSigners: () => Promise<Array<{ address: string }>>;
    getContractFactory: (name: string) => Promise<{
      deploy: () => Promise<{
        waitForDeployment: () => Promise<void>;
        getAddress: () => Promise<string>;
        connect: (signer: unknown) => {
          registerWorld: (
            sceneHash: `0x${string}`,
            metadataURI: string
          ) => Promise<{ hash: string; wait: () => Promise<{ hash?: string } | null> }>;
        };
        worldIdBySceneHash: (sceneHash: `0x${string}`) => Promise<bigint>;
        worlds: (worldId: bigint) => Promise<{
          creator: string;
          sceneHash: string;
          metadataURI: string;
          createdAt: bigint;
        }>;
      }>;
    }>;
  };
}

const hardhat = hre as unknown as HardhatEthersRuntime;

const outputDir = path.resolve(process.cwd(), "submission");
const outputFile = path.join(outputDir, "local-chain-proof.json");

const [deployer] = await hardhat.ethers.getSigners();
const Registry = await hardhat.ethers.getContractFactory("WorldRegistry");
const registry = await Registry.deploy();
await registry.waitForDeployment();
const registryAddress = await registry.getAddress();

const previousRegistry = process.env.WORLD_REGISTRY_ADDRESS;
const previousRpc = process.env.RPC_URL;
const previousPrivateKey = process.env.DEPLOYER_PRIVATE_KEY;
const previousChainId = process.env.CHAIN_ID;

process.env.WORLD_REGISTRY_ADDRESS = registryAddress;
process.env.RPC_URL = "hardhat-in-process";
process.env.DEPLOYER_PRIVATE_KEY = "hardhat-in-process";
process.env.CHAIN_ID = "31337";

const run = await runWorldForgeAgent({
  prompt: defaultPrompt,
  mode: "replay",
  chainRegistrar: async ({ sceneHash, metadataURI }) => {
    const tx = await registry.connect(deployer).registerWorld(sceneHash, metadataURI);
    const receipt = await tx.wait();
    return {
      network: "Hardhat in-process",
      contractAddress: registryAddress,
      transactionHash: receipt?.hash ?? tx.hash,
      safetyBoundary:
        "This proof uses an in-process Hardhat chain and a generated signer. It demonstrates real contract state mutation without exposing private keys or requiring public testnet funds."
    };
  }
});

process.env.WORLD_REGISTRY_ADDRESS = previousRegistry;
process.env.RPC_URL = previousRpc;
process.env.DEPLOYER_PRIVATE_KEY = previousPrivateKey;
process.env.CHAIN_ID = previousChainId;

if (!run.delivery?.sceneHash) {
  throw new Error("Agent run did not produce a scene hash.");
}

const sceneHash = run.delivery.sceneHash as `0x${string}`;
const worldId = await registry.worldIdBySceneHash(sceneHash);
const world = await registry.worlds(worldId);

const proof = {
  generatedAt: new Date().toISOString(),
  runId: run.runId,
  agentStatus: run.status,
  prompt: run.prompt,
  contractAddress: registryAddress,
  deployer: deployer.address,
  worldId: worldId.toString(),
  sceneHash: run.delivery.sceneHash,
  metadataURI: run.delivery.metadataURI,
  transactionHash: run.delivery.transactionHash,
  onChainWorld: {
    creator: world.creator,
    sceneHash: world.sceneHash,
    metadataURI: world.metadataURI,
    createdAt: world.createdAt.toString()
  },
  traceEventTypes: run.events.map((event) => event.type),
  validation: run.world?.validation
};

await mkdir(outputDir, { recursive: true });
await writeFile(outputFile, JSON.stringify(proof, null, 2), "utf8");

console.log(`Local chain proof written to ${outputFile}`);
console.log(`World ${proof.worldId} registered at ${registryAddress}`);
