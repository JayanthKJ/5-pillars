// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CaseRegistry {
    struct Case {
        bytes32 caseKey;
        bytes32 caseHash;
        address filedBy;
        uint256 timestamp;
    }

    mapping(bytes32 => Case) public cases;

    event CaseRegistered(bytes32 indexed caseKey, bytes32 caseHash, address indexed filedBy);

    function registerCase(bytes32 caseKey, bytes32 caseHash) public {
        require(cases[caseKey].timestamp == 0, "Case already exists");
        cases[caseKey] = Case(caseKey, caseHash, msg.sender, block.timestamp);
        emit CaseRegistered(caseKey, caseHash, msg.sender);
    }

    function getCase(bytes32 caseKey) public view returns (Case memory) {
        require(cases[caseKey].timestamp != 0, "Case not found");
        return cases[caseKey];
    }
}
