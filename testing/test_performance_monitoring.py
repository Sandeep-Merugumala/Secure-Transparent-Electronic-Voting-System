"""
Module 5.3 - System Performance Monitoring
Pytest API Tests

Tests:
5.3.1 - GET /api/metrics returns election and performance metrics
5.3.2 - GET /api/metrics/health returns service health status

Run:
    cd testing && source venv/bin/activate
    pytest test_performance_monitoring.py -v -s
"""

import pytest
import requests

BASE_URL = "http://localhost:5001"

def test_5_3_1_get_metrics():
    """5.3.1 - GET /api/metrics returns system performance data."""
    res = requests.get(f"{BASE_URL}/api/metrics")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}:{res.text}"
    data = res.json()
    
    # Check structure (5.3.1.1, 5.3.2.1)
    assert "election" in data
    assert "performance" in data
    assert "system" in data
    assert "timeSeries" in data
    
    assert "activeConnections" in data["performance"]
    assert "votesPerSec" in data["performance"]
    assert "errorsPerMin" in data["performance"]
    
    print("\n[5.3.1] Metrics endpoint returned correct structure.")


def test_5_3_2_get_health():
    """5.3.2 - GET /api/metrics/health returns component status."""
    res = requests.get(f"{BASE_URL}/api/metrics/health")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}:{res.text}"
    data = res.json()
    
    assert "overall" in data
    assert "services" in data
    
    assert "database" in data["services"]
    assert "api" in data["services"]
    assert "blockchain" in data["services"]
    
    print(f"\n[5.3.2] Health endpoint overall status: {data['overall']}")

