require("dotenv").config();
const hre = require("hardhat");
const { ethers } = hre;

async function main() {
  const [deployer] = await ethers.getSigners();
  if (!deployer) throw new Error("No accounts. Set PRIVATE_KEY in .env and ensure hardhat.config.js reads it.");
  console.log("Deployer:", await deployer.getAddress());

  const WETH9 = process.env.WETH9;
  if (!WETH9) throw new Error("Set WETH9 env var to your WETH9 address");

  // 1) Uniswap V3 Factory (core)
  const Factory = await ethers.getContractFactory(
    "contracts/v3-core/UniswapV3Factory.sol:UniswapV3Factory"
  );
  const factory = await Factory.deploy();
  await factory.waitForDeployment();
  const factoryAddr = await factory.getAddress();
  console.log("UniswapV3Factory:", factoryAddr);

  // 2) NFTDescriptor (library)
  const NFTDesc = await ethers.getContractFactory(
    "contracts/v3-periphery/libraries/NFTDescriptor.sol:NFTDescriptor"
  );
  const nftDescriptor = await NFTDesc.deploy();
  await nftDescriptor.waitForDeployment();
  const nftDescAddr = await nftDescriptor.getAddress();
  console.log("NFTDescriptor (lib):", nftDescAddr);

  // 3) NonfungibleTokenPositionDescriptor (links NFTDescriptor)
  //    v1.3.0 ctor: (address _weth9, bytes32 _nativeCurrencyLabelBytes)
  const nativeLabel = ethers.encodeBytes32String("ETHW");
  const NTPD = await ethers.getContractFactory(
    "contracts/v3-periphery/NonfungibleTokenPositionDescriptor.sol:NonfungibleTokenPositionDescriptor",
    {
      libraries: {
        "contracts/v3-periphery/libraries/NFTDescriptor.sol:NFTDescriptor": nftDescAddr,
      },
    }
  );
  const ntpd = await NTPD.deploy(WETH9, nativeLabel);
  await ntpd.waitForDeployment();
  const ntpdAddr = await ntpd.getAddress();
  console.log("NonfungibleTokenPositionDescriptor:", ntpdAddr);

  // 4) NonfungiblePositionManager (factory, weth9, descriptor)
  const NPM = await ethers.getContractFactory(
    "contracts/v3-periphery/NonfungiblePositionManager.sol:NonfungiblePositionManager"
  );
  const npm = await NPM.deploy(factoryAddr, WETH9, ntpdAddr);
  await npm.waitForDeployment();
  const npmAddr = await npm.getAddress();
  console.log("NonfungiblePositionManager:", npmAddr);

  // 5) SwapRouter (factory, weth9)
  const SR = await ethers.getContractFactory(
    "contracts/v3-periphery/SwapRouter.sol:SwapRouter"
  );
  const swapRouter = await SR.deploy(factoryAddr, WETH9);
  await swapRouter.waitForDeployment();
  const routerAddr = await swapRouter.getAddress();
  console.log("SwapRouter:", routerAddr);

  // 6) QuoterV2 (factory, weth9)
  const Q2 = await ethers.getContractFactory(
    "contracts/v3-periphery/lens/QuoterV2.sol:QuoterV2"
  );
  const quoterV2 = await Q2.deploy(factoryAddr, WETH9);
  await quoterV2.waitForDeployment();
  const quoterAddr = await quoterV2.getAddress();
  console.log("QuoterV2:", quoterAddr);

  // Persist
  const fs = require("fs");
  const net = await deployer.provider.getNetwork();
  fs.writeFileSync(
    "address.json",
    JSON.stringify(
      {
        chainId: Number(net.chainId),
        factory: factoryAddr,
        nftDescriptor: nftDescAddr,
        positionDescriptor: ntpdAddr,
        positionManager: npmAddr,
        swapRouter: routerAddr,
        quoterV2: quoterAddr,
        weth9: WETH9,
        nativeLabelHex: nativeLabel,
      },
      null,
      2
    )
  );
  console.log("Wrote address.json");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
