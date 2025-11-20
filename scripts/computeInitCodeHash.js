const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const jsonFilePath = path.resolve(__dirname, '../artifacts/contracts/v3-core/UniswapV3Pool.sol/UniswapV3Pool.json');



async function computeInitCodeHash() {
  try {
    const contractJson = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));

    if (!contractJson.bytecode) {
      throw new Error('Bytecode not found in the ABI JSON file.');
    }

    const computedInitCodeHash = ethers.keccak256(contractJson.bytecode);

    console.log('INIT_CODE_HASH:', computedInitCodeHash);
    return computedInitCodeHash;
  } catch (error) {
    console.error('Error while calculating INIT_CODE_HASH:', error); 
  }
}

computeInitCodeHash();  