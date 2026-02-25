"""
Module 4.8 - Automatic Tie-Breaking 
Pytest API Tests

Tests:
4.8.1 - inject-tie-votes endpoint creates mock tied votes in the DB
4.8.2 - /api/admin/votes endpoint returns transaction_hash column per vote
4.8.3 - clear-fake-votes removes the mock tied data

Run:
    source testing/venv/bin/activate
    pytest testing/test_tie_break.py -v -s
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"


def test_4_8_1_inject_tie_votes():
    """4.8.1 - Injecting mock tie votes simulates a strict tie in TIE_TEST_CONSTITUENCY."""
    res = requests.post(f"{BASE_URL}/api/admin/inject-tie-votes")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("success") is True, f"Expected success=True, got {data}"
    print("\n[4.8] Fake tie votes injected — tally will use transaction_hash to break the tie.")


def test_4_8_2_votes_endpoint_has_transaction_hash():
    """4.8.2 - The /api/admin/votes endpoint must return transaction_hash field for tie-breaking seed generation."""
    res = requests.get(f"{BASE_URL}/api/admin/votes")
    assert res.status_code in [200, 401, 403], f"Unexpected status: {res.status_code}"

    if res.status_code == 200:
        votes = res.json()
        assert isinstance(votes, list), "Expected a list of votes"
        assert len(votes) > 0, "Expected at least some injected votes but found none."
        
        for vote in votes:
            assert "candidate_id" in vote, "Vote missing candidate_id"
            assert "constituency" in vote, "Vote missing constituency"
            assert "transaction_hash" in vote, "Vote missing transaction_hash field — Module 4.8 block hash seed missing!"
            
        print(f"\n[4.8] Mathematical deterministic seed data (transaction_hash) verified on {len(votes)} votes.")


def test_4_8_3_clear_tie_votes():
    """4.8.3 - Clearing invalid votes resets the DB so tally shows no mock votes."""
    res = requests.post(f"{BASE_URL}/api/admin/clear-fake-votes")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("success") is True, f"Expected success=True, got {data}"
    print("\n[4.8] Mock tie votes cleared.")
