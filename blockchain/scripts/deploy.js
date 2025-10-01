import { ethers } from "hardhat";
import fs from "fs";

async function main() {
  const CaseRegistry = await ethers.getContractFactory("CaseRegistry");
  const caseRegistry = await CaseRegistry.deploy();

  await caseRegistry.deployed();
  console.log("✅ CaseRegistry deployed at:", caseRegistry.address);

  // Save contract address for backend
  fs.writeFileSync("../backend/.env", `CONTRACT_ADDRESS=${caseRegistry.address}\n`, { flag: "w" });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
