"""
Module 5.2 - Candidate Management CRUD
Pytest API Tests

Tests:
5.2.1 - Set PRE_POLL to unlock ballot
5.2.2 - POST /api/candidate adds a test candidate
5.2.3 - GET /api/candidates returns the new candidate
5.2.4 - PUT /api/candidate/:id updates the candidate
5.2.5 - DELETE /api/candidate/:id removes the candidate
5.2.6 - Set LIVE and verify PUT is blocked (ballot locked)
5.2.7 - Set LIVE and verify DELETE is blocked (ballot locked)
5.2.8 - Restore phase to LIVE

Run:
    cd testing && source venv/bin/activate
    pytest test_candidate_crud.py -v -s
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"
TEST_CANDIDATE = None  # will hold id after creation


def test_5_2_1_set_pre_poll():
    """5.2.1 - Set election to PRE_POLL to unlock the ballot for CRUD."""
    res = requests.post(f"{BASE_URL}/api/election/update", json={"phase": "PRE_POLL"})
    assert res.status_code == 200
    assert res.json().get("success") is True
    print("\n[5.2.1] Phase set to PRE_POLL — ballot unlocked.")


def test_5_2_2_add_candidate():
    """5.2.2 - POST /api/candidate creates a new test candidate."""
    global TEST_CANDIDATE
    res = requests.post(f"{BASE_URL}/api/candidate", json={
        "name": "Test Candidate 5.2",
        "party": "Test Party",
        "symbol": "🧪",
        "constituency": "Wyra"
    })
    assert res.status_code == 201, f"Expected 201, got {res.status_code}: {res.text}"
    print("\n[5.2.2] Test candidate added to Wyra constituency.")


def test_5_2_3_get_candidate_appears():
    """5.2.3 - GET /api/candidates returns the newly added candidate (5.2.3.1)."""
    global TEST_CANDIDATE
    res = requests.get(f"{BASE_URL}/api/candidates", params={"constituency": "Wyra"})
    assert res.status_code == 200
    candidates = res.json()
    match = [c for c in candidates if c["name"] == "Test Candidate 5.2"]
    assert len(match) > 0, "Test candidate not found in ballot!"
    TEST_CANDIDATE = match[0]["id"]
    print(f"\n[5.2.3] Test candidate found on ballot with id={TEST_CANDIDATE}.")


def test_5_2_4_update_candidate():
    """5.2.4 - PUT /api/candidate/:id updates name and symbol."""
    assert TEST_CANDIDATE is not None, "No test candidate id available"
    res = requests.put(f"{BASE_URL}/api/candidate/{TEST_CANDIDATE}", json={
        "name": "Updated Candidate 5.2",
        "party": "Updated Party",
        "symbol": "✅"
    })
    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"
    data = res.json()
    assert data["candidate"]["name"] == "Updated Candidate 5.2"
    assert data["candidate"]["symbol"] == "✅"
    print(f"\n[5.2.4] Candidate id={TEST_CANDIDATE} updated successfully.")


def test_5_2_5_delete_candidate():
    """5.2.5 - DELETE /api/candidate/:id removes the candidate from ballot (5.2.3.1)."""
    assert TEST_CANDIDATE is not None
    res = requests.delete(f"{BASE_URL}/api/candidate/{TEST_CANDIDATE}")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}: {res.text}"
    assert res.json().get("success") is True

    # Verify deleted from ballot
    check = requests.get(f"{BASE_URL}/api/candidates", params={"constituency": "Wyra"})
    remaining = [c for c in check.json() if c["name"] == "Updated Candidate 5.2"]
    assert len(remaining) == 0, "Deleted candidate still on ballot!"
    print(f"\n[5.2.5] Candidate deleted and removed from ballot.")


def test_5_2_6_put_blocked_during_live():
    """5.2.6 - PUT is blocked when phase is LIVE (ballot locked)."""
    requests.post(f"{BASE_URL}/api/election/update", json={"phase": "LIVE"})
    res = requests.put(f"{BASE_URL}/api/candidate/1", json={
        "name": "Hacked Name", "party": "Hacked", "symbol": "💀"
    })
    assert res.status_code == 403, f"Expected 403, got {res.status_code}"
    assert "locked" in res.json().get("error", "").lower()
    print("\n[5.2.6] PUT correctly blocked during LIVE — ballot is locked.")


def test_5_2_7_delete_blocked_during_live():
    """5.2.7 - DELETE is blocked when phase is LIVE (ballot locked)."""
    res = requests.delete(f"{BASE_URL}/api/candidate/1")
    assert res.status_code == 403, f"Expected 403, got {res.status_code}"
    assert "locked" in res.json().get("error", "").lower()
    print("\n[5.2.7] DELETE correctly blocked during LIVE — ballot is locked.")


def test_5_2_8_restore_phase():
    """5.2.8 - Restore election to LIVE after tests."""
    res = requests.post(f"{BASE_URL}/api/election/update", json={"phase": "LIVE"})
    assert res.status_code == 200
    print("\n[5.2.8] Phase restored to LIVE. All tests complete.")
