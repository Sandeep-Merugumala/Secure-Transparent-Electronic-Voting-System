import pytest
import requests
BASE_URL = "http://localhost:5001"

def test_fraud_database_breach_simulation():
    url = f"{BASE_URL}/api/admin/inject-fake-vote"
    response = requests.post(url, headers={"Authorization": "Bearer TEST_TOKEN"})
    assert response.status_code == 200, "Expected 200 OK from server"
    assert "Watchdog" in response.json()["message"]

def test_fraud_database_reset():
    url = f"{BASE_URL}/api/admin/clear-fake-votes"
    response = requests.post(url, headers={"Authorization": "Bearer TEST_TOKEN"})
    assert response.status_code == 200
    assert response.json()["success"] == True
