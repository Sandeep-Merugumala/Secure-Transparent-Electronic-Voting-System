"""
Module 5.1 - Election Phase State Machine
Pytest API Tests

Tests:
5.1.1 - GET /api/election/status returns current phase
5.1.2 - POST /api/election/update transitions phase to PRE_POLL
5.1.3 - POST /api/vote returns 'Election Not Started' when in PRE_POLL
5.1.4 - POST /api/vote returns 'Election Has Ended' when in POST_POLL  
5.1.5 - Restore phase to LIVE after all tests

Run:
    source testing/venv/bin/activate
    pytest testing/test_election_phase.py -v -s
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"


def test_5_1_1_get_election_status():
    """5.1.1 - GET /api/election/status returns a valid election phase object."""
    res = requests.get(f"{BASE_URL}/api/election/status")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert "phase" in data, "Response missing 'phase' field"
    assert data["phase"] in ["PRE_POLL", "LIVE", "POST_POLL"], f"Unexpected phase value: {data['phase']}"
    assert "is_kill_switch_active" in data, "Response missing 'is_kill_switch_active' field"
    print(f"\n[5.1.1] Current phase: {data['phase']}, Kill switch: {data['is_kill_switch_active']}")


def test_5_1_2_transition_to_pre_poll():
    """5.1.2 - POST /api/election/update successfully transitions phase to PRE_POLL."""
    res = requests.post(f"{BASE_URL}/api/election/update", json={"phase": "PRE_POLL"})
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    data = res.json()
    assert data.get("success") is True, f"Expected success=True, got {data}"
    print("\n[5.1.2] Phase successfully transitioned to PRE_POLL.")


def test_5_1_3_vote_blocked_in_pre_poll():
    """5.1.3 - POST /api/vote returns 'Election Not Started' when phase is PRE_POLL."""
    res = requests.post(f"{BASE_URL}/api/vote", json={})
    assert res.status_code == 403, f"Expected 403, got {res.status_code}"
    data = res.json()
    assert data.get("error") == "Election Not Started", f"Expected 'Election Not Started', got: {data}"
    print("\n[5.1.3] Voting correctly blocked: 'Election Not Started'.")


def test_5_1_4_vote_blocked_in_post_poll():
    """5.1.4 - POST /api/vote returns 'Election Has Ended' when phase is POST_POLL."""
    # Transition to POST_POLL
    requests.post(f"{BASE_URL}/api/election/update", json={"phase": "POST_POLL"})

    res = requests.post(f"{BASE_URL}/api/vote", json={})
    assert res.status_code == 403, f"Expected 403, got {res.status_code}"
    data = res.json()
    assert data.get("error") == "Election Has Ended", f"Expected 'Election Has Ended', got: {data}"
    print("\n[5.1.4] Voting correctly blocked: 'Election Has Ended'.")


def test_5_1_5_restore_phase_to_live():
    """5.1.5 - Restore the phase to LIVE and deactivate kill switch after all tests."""
    res = requests.post(f"{BASE_URL}/api/election/update", json={"phase": "LIVE", "isKillSwitch": False})
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    assert res.json().get("success") is True

    # Confirm LIVE
    status = requests.get(f"{BASE_URL}/api/election/status").json()
    assert status["phase"] == "LIVE", f"Phase not restored to LIVE: {status}"
    print(f"\n[5.1.5] Phase restored to LIVE successfully.")
