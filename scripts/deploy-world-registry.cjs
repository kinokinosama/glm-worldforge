const { ethers } = require("hardhat");

async function main() {
  const Registry = await ethers.getContractFactory("WorldRegistry");
  const registry = await Registry.deploy();
  await registry.waitForDeployment();

  const address = await registry.getAddress();
  console.log(`WorldRegistry deployed to ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
