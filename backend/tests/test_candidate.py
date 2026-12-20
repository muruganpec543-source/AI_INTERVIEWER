from fastapi.testclient import TestClient


def test_create_candidate(client: TestClient) -> None:
    response = client.post(
        "/api/v1/candidates",
        json={"name": "  Ada Lovelace  ", "target_role": " Software Engineer "},
    )
    assert response.status_code == 201
    assert response.json()["name"] == "Ada Lovelace"
    assert response.json()["target_role"] == "Software Engineer"


def test_candidate_validation(client: TestClient) -> None:
    response = client.post(
        "/api/v1/candidates",
        json={"name": "A", "target_role": "Engineer"},
    )
    assert response.status_code == 422
