const hre = require("hardhat");

async function main() {
  const initialSupply = hre.ethers.parseUnits("1000000", 18); // 1,000,000 NUN

  const Nuncoin = await hre.ethers.getContractFactory("Nuncoin");
  const nuncoin = await Nuncoin.deploy(initialSupply);
  await nuncoin.waitForDeployment();

  console.log(`Nuncoin deployed to: ${await nuncoin.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
