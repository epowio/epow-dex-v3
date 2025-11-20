require("@nomicfoundation/hardhat-ethers");

const PRIVATE_KEY = process.env.PRIVATE_KEY || "";

module.exports = {
  solidity: {
    version: "0.7.6",
    settings: { optimizer: { enabled: true, runs: 200 }, evmVersion: "istanbul" },
  },
  networks: {
    ethw: {
      url: "https://mainnet.ethereumpow.org",
      chainId: 10001,
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },
};
