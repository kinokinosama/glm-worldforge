require("dotenv/config");
require("@nomicfoundation/hardhat-toolbox");

const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
const rpcUrl = process.env.RPC_URL;

/** @type import("hardhat/config").HardhatUserConfig */
module.exports = {
  solidity: "0.8.24",
  networks: {
    hardhat: {},
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    sepolia: {
      url: rpcUrl || "",
      accounts: privateKey ? [privateKey] : []
    },
    amoy: {
      url: rpcUrl || "",
      accounts: privateKey ? [privateKey] : []
    }
  },
  paths: {
    tests: "test/contracts"
  }
};
