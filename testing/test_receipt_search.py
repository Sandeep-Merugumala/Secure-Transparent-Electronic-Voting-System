"""
Module 5.4 - Voter Receipt Search
Pytest API Tests

Tests:
5.4.1.1 - Verify receipt with valid hash
5.4.3.1 - Verify receipt with invalid hash

Run:
    cd testing && source venv/bin/activate
    pytest test_receipt_search.py -v -s
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"

def test_5_4_1_verify_valid_receipt():
    """5.4.1.1 - Valid hash shows 'Vote Recorded at Block #123'."""
    # First, get a valid hash from the ledger
    ledger_res = requests.get(f"{BASE_URL}/api/public-ledger")
    ledger_data = ledger_res.json()
    
    if len(ledger_data) == 0:
        pytest.skip("No votes in ledger to test against")
        
    valid_hash = ledger_data[0]["transaction_hash"]
    
    res = requests.post(f"{BASE_URL}/api/verify-receipt", json={"transactionHash": valid_hash})
    assert res.status_code == 200
    data = res.json()
    
    assert data["verified"] is True
    assert "vote" in data
    assert "blockNumber" in data["vote"]
    assert "transactionHash" in data["vote"]
    assert "constituency" in data["vote"]
    assert data["vote"]["transactionHash"] == valid_hash
    print(f"\n[5.4.1] Valid receipt verified successfully. Block: #{data['vote']['blockNumber']}")

def test_5_4_3_verify_invalid_receipt():
    """5.4.3.1 - Invalid hash shows 'Not Found'."""
    invalid_hash = "0" * 64
    
    res = requests.post(f"{BASE_URL}/api/verify-receipt", json={"transactionHash": invalid_hash})
    assert res.status_code == 200
    data = res.json()
    
    assert data["verified"] is False
    assert "message" in data
    assert "not found" in data["message"].lower()
    print(f"\n[5.4.3] Invalid receipt correctly rejected: {data['message']}")

def test_5_4_malformed_receipt():
    """Test malformed hash (wrong length)."""
    res = requests.post(f"{BASE_URL}/api/verify-receipt", json={"transactionHash": "too_short"})
    assert res.status_code == 400
    print("\n[5.4] Malformed receipt returned 400 Bad Request as expected.")
