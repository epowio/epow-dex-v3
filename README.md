# EPoW DEX – Uniswap v3 Fork on ETHW

This repository is a fork of the Uniswap v3 protocol (core + periphery), configured and deployed for the **EPoW / ETHW** ecosystem.

It provides:

- Uniswap v3 **Core** contracts (AMM logic, pools, factory)
- Uniswap v3 **Periphery** contracts (position manager, router, quoter, etc.)
- EPoW-specific deployment scripts and config (RPC, WETHW, addresses)
- A contract address manifest for front-end integration

> This codebase is heavily based on the official Uniswap v3 repos:
> - `https://github.com/Uniswap/v3-core`
> - `https://github.com/Uniswap/v3-periphery`

---

## Architecture

Main components:

- **v3-core**
  - `UniswapV3Factory`
  - `UniswapV3Pool`
  - Supporting libraries (TickMath, SwapMath, etc.)

- **v3-periphery**
  - `NonfungiblePositionManager`
  - `NonfungibleTokenPositionDescriptor`
  - `SwapRouter`
  - `Quoter` / `QuoterV2`
  - Helper libraries and interfaces

- **EPoW additions**
  - Hardhat config for ETHW network
  - Deployment scripts for:
    - Factory
    - Position Manager
    - Swap Router
    - Quoter

---

## Deployed Contracts (ETHW)

Verified contract addresses on ETHW mainnet (OKLink):

- V3Factory: `0xdc4ffc7665087e15e30037223a6df4a90c63e332`  
  OKLink: https://www.oklink.com/ethereum-pow/address/0xdc4ffc7665087e15e30037223a6df4a90c63e332/contract

-NonfungiblePositionManager: `0x3f08213f8d29f209b6665b6855a64f6791368ec4`  
  OKLink: https://www.oklink.com/ethereum-pow/address/0x3f08213f8d29f209b6665b6855a64f6791368ec4/contract

-SwapRouter: `0xc1c4c18b2ee1dfeda5a63a33171845b2916d1ba1`  
  OKLink: https://www.oklink.com/ethereum-pow/address/0xc1c4c18b2ee1dfeda5a63a33171845b2916d1ba1/contract

Use these addresses in your frontend config and deployment scripts as needed.

---

## Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
