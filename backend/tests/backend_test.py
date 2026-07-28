"""Backend tests for Janna Schwartz portfolio - bookings endpoint."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://schwartz-portfolio.preview.emergentagent.com").rstrip("/")


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


class TestHealth:
    def test_root(self, api):
        r = api.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert r.json().get("message") == "Hello World"


class TestBookings:
    def test_create_booking_success(self, api):
        payload = {
            "name": "TEST_User",
            "email": "test.user@example.com",
            "message": "TEST_ Hi, interested in booking Janna for a shoot."
        }
        r = api.post(f"{BASE_URL}/api/bookings", json=payload)
        assert r.status_code == 200, f"Body: {r.text}"
        data = r.json()
        assert data.get("status") == "success"
        assert "id" in data and isinstance(data["id"], str)

    def test_missing_fields_422(self, api):
        r = api.post(f"{BASE_URL}/api/bookings", json={})
        assert r.status_code == 422

    def test_invalid_email_422(self, api):
        r = api.post(f"{BASE_URL}/api/bookings", json={
            "name": "X", "email": "not-an-email", "message": "hi"
        })
        assert r.status_code == 422

    def test_empty_name_422(self, api):
        r = api.post(f"{BASE_URL}/api/bookings", json={
            "name": "", "email": "a@b.com", "message": "hi"
        })
        assert r.status_code == 422

    def test_empty_message_422(self, api):
        r = api.post(f"{BASE_URL}/api/bookings", json={
            "name": "X", "email": "a@b.com", "message": ""
        })
        assert r.status_code == 422
