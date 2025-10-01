const fs = require("fs");
const path = require("path");

async function exportABI() {
  const contractName = "CaseRegistry";
  const artifactPath = path.join(
    __dirname,
    `../artifacts/contracts/${contractName}.sol/${contractName}.json`
  );
  const artifact = require(artifactPath);

  fs.writeFileSync(
    path.join(__dirname, "../../backend/CaseRegistryABI.json"),
    JSON.stringify(artifact.abi, null, 2)
  );
  console.log("ABI exported to backend/CaseRegistryABI.json");
}

exportABI();
