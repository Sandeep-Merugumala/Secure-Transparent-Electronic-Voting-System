import pytest
import requests
BASE_URL = "http://localhost:5001"

def test_voice_assistant_api_health():
    url = f"{BASE_URL}/api/health"
    response = requests.get(url)
    assert response.status_code == 200, "Voice Assistant requires backend gateway."
