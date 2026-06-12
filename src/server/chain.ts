import { createPublicClient, createWalletClient, http, isAddress, parseAbi, type Hex } from "viem";
import { hardhat, sepolia, polygonAmoy } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";

export interface ChainDeliveryInput {
  sceneHash: Hex;
  metadataURI: string;
}

export interface ChainDeliveryResult {
  network: string;
  contractAddress?: string;
  transactionHash?: string;
  safetyBoundary: string;
}

export type ChainRegistrar = (input: ChainDeliveryInput) => Promise<ChainDeliveryResult>;

const registryAbi = parseAbi([
  "function registerWorld(bytes32 sceneHash, string metadataURI) returns (uint256)",
  "function worldCount() view returns (uint256)"
]);

function resolveChain() {
  const chainId = Number(process.env.CHAIN_ID ?? 31337);
  if (chainId === sepolia.id) return sepolia;
  if (chainId === polygonAmoy.id) return polygonAmoy;
  return hardhat;
}

export const defaultChainRegistrar: ChainRegistrar = async (input) => {
  const contractAddress = process.env.WORLD_REGISTRY_ADDRESS;
  const rpcUrl = process.env.RPC_URL;
  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

  const safetyBoundary =
    "Private keys are read only by the backend. Replay mode never broadcasts transactions. Testnet writes require RPC_URL, DEPLOYER_PRIVATE_KEY, and WORLD_REGISTRY_ADDRESS.";

  if (!contractAddress || !rpcUrl || !privateKey || !isAddress(contractAddress)) {
    return {
      network: "replay/local-dry-run",
      contractAddress: contractAddress && isAddress(contractAddress) ? contractAddress : undefined,
      transactionHash: "0xreplay000000000000000000000000000000000000000000000000000000000000",
      safetyBoundary
    };
  }

  const chain = resolveChain();
  const account = privateKeyToAccount(privateKey as Hex);
  const publicClient = createPublicClient({ chain, transport: http(rpcUrl) });
  const walletClient = createWalletClient({ account, chain, transport: http(rpcUrl) });

  const { request } = await publicClient.simulateContract({
    address: contractAddress,
    abi: registryAbi,
    functionName: "registerWorld",
    args: [input.sceneHash, input.metadataURI],
    account
  });
  const transactionHash = await walletClient.writeContract(request);

  return {
    network: chain.name,
    contractAddress,
    transactionHash,
    safetyBoundary
  };
};
