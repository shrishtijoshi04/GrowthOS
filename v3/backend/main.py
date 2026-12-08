import os
from uuid import UUID, uuid4
from fastapi import Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
import httpx
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="GrowthOS V3", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=[os.getenv("WEB_ORIGIN","http://localhost:3000")], allow_methods=["GET","POST"], allow_headers=["Authorization","Content-Type"])
bearer = HTTPBearer(auto_error=False)

def config():
    url, key = os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_ANON_KEY")
    if not url or not key:
        raise HTTPException(503,"Authentication provider not configured")
    return url.rstrip("/"), key

def session(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)):
    if not credentials:
        raise HTTPException(401,"Bearer token required")
    url,key=config()
    headers={"apikey":key,"Authorization":"Bearer "+credentials.credentials}
    try:
        response=httpx.get(url+"/auth/v1/user",headers=headers,timeout=5)
    except httpx.RequestError:
        raise HTTPException(503,"Identity provider unavailable")
    if response.status_code in (401,403):
        raise HTTPException(401,"Invalid session")
    if response.status_code != 200:
        raise HTTPException(503,"Identity provider unavailable")
    return url,headers

def db(session, method, path, **kwargs):
    url,headers=session
    try:
        response=httpx.request(method,url+"/rest/v1/"+path,headers={**headers,"Prefer":"return=representation"},timeout=10,**kwargs)
    except httpx.RequestError:
        raise HTTPException(503,"Database unavailable")
    if response.status_code>=400:
        raise HTTPException(403 if response.status_code==403 else 409 if response.status_code==409 else 503,"Database request rejected")
    return response.json() if response.content else None

class WorkspaceInput(BaseModel):
    id: UUID
    name: str = Field(min_length=1,max_length=100)

@app.get("/health")
def health():
    return {"status":"ok","version":"0.1.0"}

@app.get("/v1/demo")
def demo():
    return {"source":"synthetic","events":[{"event_id":"demo-1","external_user_id":"a","event_name":"signup_completed","occurred_at":"2026-01-01T00:00:00Z","schema_version":1},{"event_id":"demo-2","external_user_id":"a","event_name":"onboarding_completed","occurred_at":"2026-01-02T00:00:00Z","schema_version":1}]}

@app.get("/v1/workspaces")
def workspaces(s=Depends(session)):
    return db(s,"GET","workspaces",params={"select":"id,name","order":"id","limit":100})

@app.post("/v1/workspaces")
def create_workspace(body:WorkspaceInput,s=Depends(session)):
    return db(s,"POST","rpc/create_workspace",json={"wid":str(body.id),"label":body.name})

@app.get("/v1/workspaces/{workspace_id}/projects")
def projects(workspace_id:UUID,s=Depends(session)):
    rows=db(s,"GET","workspaces",params={"id":"eq."+str(workspace_id),"select":"id"})
    if not rows:
        raise HTTPException(404,"Workspace not found")
    return db(s,"GET","projects",params={"workspace_id":"eq."+str(workspace_id),"select":"id,name","limit":100})

@app.exception_handler(HTTPException)
async def api_error(request:Request,exc:HTTPException):
    return JSONResponse(status_code=exc.status_code,content={"code":"HTTP_"+str(exc.status_code),"message":str(exc.detail),"request_id":str(uuid4()),"field_errors":[]},headers=exc.headers)

@app.exception_handler(RequestValidationError)
async def validation_error(request:Request,exc:RequestValidationError):
    return JSONResponse(status_code=422,content={"code":"VALIDATION_ERROR","message":"Invalid request","request_id":str(uuid4()),"field_errors":[{"field":".".join(map(str,e["loc"])),"message":e["msg"]} for e in exc.errors()]})

@app.post("/v1/workspaces/{workspace_id}/projects")
def create_project(workspace_id:UUID,body:WorkspaceInput,s=Depends(session)):
    projects(workspace_id,s)
    return db(s,"POST","projects",json={"id":str(body.id),"workspace_id":str(workspace_id),"name":body.name})
