from web3 import Web3
import os
import json

# Load environment variables
CONTRACT_ADDRESS = os.getenv("CONTRACT_ADDRESS")
PRIVATE_KEY = os.getenv("PRIVATE_KEY")   # Your Hardhat account private key
RPC_URL = os.getenv("RPC_URL", "http://127.0.0.1:8545")

# Setup web3
w3 = Web3(Web3.HTTPProvider(RPC_URL))
account = w3.eth.account.from_key(PRIVATE_KEY)

# Load ABI from build
with open("../blockchain/artifacts/contracts/CaseRegistry.sol/CaseRegistry.json") as f:
    abi = json.load(f)["abi"]

contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=abi)

def register_case(complaint_id: str, user_id: str, timestamp: str):
    case_key = w3.keccak(text=complaint_id + user_id + timestamp)
    case_hash = w3.keccak(text=complaint_id)

    nonce = w3.eth.get_transaction_count(account.address)
    tx = contract.functions.registerCase(case_key, case_hash).build_transaction({
        "from": account.address,
        "nonce": nonce,
        "gas": 500000,
        "gasPrice": w3.eth.gas_price
    })

    signed_tx = w3.eth.account.sign_transaction(tx, private_key=PRIVATE_KEY)
    tx_hash = w3.eth.send_raw_transaction(signed_tx.rawTransaction)
    receipt = w3.eth.wait_for_transaction_receipt(tx_hash)

    return {"case_key": case_key.hex(), "tx_hash": tx_hash.hex(), "status": receipt.status}

def get_case(case_key: str):
    case_key_bytes = bytes.fromhex(case_key[2:])
    case_data = contract.functions.getCase(case_key_bytes).call()
    return {
        "caseKey": case_data[0].hex(),
        "caseHash": case_data[1].hex(),
        "filedBy": case_data[2],
        "timestamp": case_data[3]
    }
