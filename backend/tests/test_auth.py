from fastapi.testclient import TestClient


def test_register_and_login(client: TestClient) -> None:
    register = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Demo User",
            "email": "demo@example.com",
            "password": "secure-password",
        },
    )
    assert register.status_code == 201
    assert register.json()["account"]["email"] == "demo@example.com"

    login = client.post(
        "/api/v1/auth/login",
        json={"email": "demo@example.com", "password": "secure-password"},
    )
    assert login.status_code == 200
    assert login.json()["access_token"]


def test_login_rejects_wrong_password(client: TestClient) -> None:
    client.post(
        "/api/v1/auth/register",
        json={
            "name": "Demo User",
            "email": "demo@example.com",
            "password": "secure-password",
        },
    )
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "demo@example.com", "password": "wrong-password"},
    )
    assert response.status_code == 401
    assert response.json()["error"]["code"] == "invalid_credentials"


def test_demo_session(client: TestClient) -> None:
    response = client.post("/api/v1/auth/demo")
    assert response.status_code == 200
    assert response.json()["candidate_id"]
    assert response.json()["resume_id"]
