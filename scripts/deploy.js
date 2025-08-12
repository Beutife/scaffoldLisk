const { ethers } = require("hardhat");

async function main() {
  const mockUSDCAddress = "0xMockUSDCAddress"; // Replace
  const baseFlowCoreAddress = "0xBaseFlowCoreAddress"; // Replace
  const amount = ethers.utils.parseUnits("1000", 6);

  const MockUSDC = await ethers.getContractFactory("MockUSDC");
  const mockUSDC = await MockUSDC.attach(mockUSDCAddress);

  await mockUSDC.approve(baseFlowCoreAddress, amount);
  console.log("Approved USDC for BaseFlowCore");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});