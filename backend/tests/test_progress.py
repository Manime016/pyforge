import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
import main

@pytest.fixture
def client(tmp_path, monkeypatch):
    engine = create_engine(f"sqlite:///{tmp_path / 'test.db'}")
    monkeypatch.setattr(main, "engine", engine)
    with TestClient(main.app) as c:
        yield c
    engine.dispose()

def test_empty(client):
    assert client.get("/progress").json() == {}

def test_save_and_retrieve(client):
    assert client.put("/progress/Python-test", json={"quiz": True, "draft": "print(1)"}).status_code == 200
    row = client.get("/progress").json()["Python-test"]
    assert row["quiz"] == 1
    assert row["draft"] == "print(1)"

def test_mastery_and_attempts(client):
    path = "/progress/Python-test"
    client.put(path, json={"quiz": True, "attempt": True})
    client.put(path, json={"passed": True, "attempt": True})
    client.put(path, json={"quiz": False, "passed": False})
    row = client.get("/progress").json()["Python-test"]
    assert (row["quiz"], row["passed"], row["attempts"]) == (1, 1, 2)

def test_independent_lessons(client):
    client.put("/progress/a", json={"quiz": True})
    client.put("/progress/b", json={"passed": True})
    rows = client.get("/progress").json()
    assert rows["a"]["passed"] == 0
    assert rows["b"]["quiz"] == 0

def test_invalid_draft(client):
    assert client.put("/progress/a", json={"draft": "x"*30001}).status_code == 422
    assert client.get("/progress").json() == {}

def test_cors(client):
    response = client.options("/progress/a", headers={
        "Origin": "https://pyforge-nu.vercel.app",
        "Access-Control-Request-Method": "PUT",
    })
    assert response.headers["access-control-allow-origin"] == "https://pyforge-nu.vercel.app"
