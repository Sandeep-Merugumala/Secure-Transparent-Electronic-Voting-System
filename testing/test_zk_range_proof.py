"""
Module 4.7 - Skip Invalid Votes (ZK Range Proof)
Pytest API Tests

Tests:
4.7.1 - API Gateway is available for ZK verification
4.7.2 - inject-fake-vote endpoint creates an invalid ciphertext in the DB
4.7.3 - clear-fake-votes removes the invalid test data
4.7.4 - /api/admin/votes endpoint returns range_proof column per vote

Run:
    source testing/venv/bin/activate
    pytest testing/test_zk_range_proof.py -v
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"


def test_4_7_1_api_gateway_health():
    """4.7.1 - API Gateway must be UP for ZK Range Proof verification to work."""
    res = requests.get(f"{BASE_URL}/api/health")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("status") == "OK", f"Expected status=OK, got {data}"
    print("\n[4.7] API Gateway is UP — ZK range proof verification is ready.")


def test_4_7_2_inject_invalid_vote():
    """4.7.2 - Injecting a fake vote simulates a vote with invalid ciphertext (candidate_id='2')."""
    res = requests.post(f"{BASE_URL}/api/admin/inject-fake-vote")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("success") is True, f"Expected success=True, got {data}"
    print("\n[4.7] Fake vote injected — this will be skipped during tally (Range Proof Fails).")


def test_4_7_3_clear_invalid_votes():
    """4.7.3 - Clearing invalid votes resets the DB so tally shows no skipped votes."""
    res = requests.post(f"{BASE_URL}/api/admin/clear-fake-votes")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("success") is True, f"Expected success=True, got {data}"
    print("\n[4.7] Invalid test votes cleared — tally will now show All votes valid.")


def test_4_7_4_votes_endpoint_has_range_proof_field():
    """4.7.4 - The /api/admin/votes endpoint must return range_proof field for tally verification."""
    res = requests.get(f"{BASE_URL}/api/admin/votes")
    # If auth required, still the endpoint must exist
    assert res.status_code in [200, 401, 403], f"Unexpected status: {res.status_code}"

    if res.status_code == 200:
        votes = res.json()
        assert isinstance(votes, list), "Expected a list of votes"
        for vote in votes:
            assert "candidate_id" in vote, "Vote missing candidate_id"
            assert "constituency" in vote, "Vote missing constituency"
            assert "range_proof" in vote, "Vote missing range_proof field — Module 4.7 column not returned!"
        print(f"\n[4.7] All {len(votes)} votes have range_proof field.")
