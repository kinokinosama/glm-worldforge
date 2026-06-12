const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("WorldRegistry", () => {
  it("registers a world package hash and metadata URI", async () => {
    const [creator] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("WorldRegistry");
    const registry = await Registry.deploy();
    await registry.waitForDeployment();

    const hash = ethers.id("neon-relic-circuit");
    await expect(registry.registerWorld(hash, "ipfs://demo/neon-relic-circuit.json"))
      .to.emit(registry, "WorldRegistered")
      .withArgs(1, creator.address, hash, "ipfs://demo/neon-relic-circuit.json");

    const world = await registry.worlds(1);
    expect(world.creator).to.equal(creator.address);
    expect(world.sceneHash).to.equal(hash);
    expect(world.metadataURI).to.equal("ipfs://demo/neon-relic-circuit.json");
    expect(await registry.worldIdBySceneHash(hash)).to.equal(1);
  });

  it("rejects duplicate scene hashes", async () => {
    const Registry = await ethers.getContractFactory("WorldRegistry");
    const registry = await Registry.deploy();
    await registry.waitForDeployment();

    const hash = ethers.id("same-world");
    await registry.registerWorld(hash, "ipfs://demo/a.json");
    await expect(registry.registerWorld(hash, "ipfs://demo/b.json")).to.be.revertedWith("world already registered");
  });
});
