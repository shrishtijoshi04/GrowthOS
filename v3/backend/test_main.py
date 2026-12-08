from fastapi.testclient import TestClient
from main import app
client=TestClient(app)
def test_health():
    assert client.get("/health").json()["status"]=="ok"
def test_demo():
    data=client.get("/v1/demo").json()
    assert data["source"]=="synthetic"
    assert len({e["event_id"] for e in data["events"]})==len(data["events"])
def test_auth_required():
    assert client.get("/v1/workspaces").status_code==401
    assert client.post("/v1/workspaces",json={"id":"00000000-0000-4000-8000-000000000001","name":"Test"}).status_code==401
def test_missing_provider(monkeypatch):
    monkeypatch.delenv("SUPABASE_URL",raising=False)
    assert client.get("/v1/workspaces",headers={"Authorization":"Bearer fake"}).status_code==503

def test_error_contract():
    r=client.get("/v1/workspaces")
    assert r.status_code==401
    assert set(r.json())=={"code","message","request_id","field_errors"}

def test_project_auth_required():
    r=client.post("/v1/workspaces/00000000-0000-4000-8000-000000000001/projects",json={"id":"00000000-0000-4000-8000-000000000002","name":"Test"})
    assert r.status_code==401
