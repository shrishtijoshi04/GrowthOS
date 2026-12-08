# GrowthOS V3 foundation
V2 root remains unchanged. This is a partial M0 implementation, not a production release.
## Local setup
Python 3.11+ and Node 22. From v3/backend: python -m venv .venv; activate it; pip install -r requirements.txt; uvicorn main:app --reload. Run python -m pytest. From v3/web: npm install; npm run dev; npm run typecheck; npm run build. Open localhost:3000; load synthetic events. API docs at localhost:8000/docs.
## Optional Supabase
Create a development project, apply migrations/ SQL from v3/supabase using SQL editor or migration tooling. Set SUPABASE_URL and SUPABASE_ANON_KEY in backend environment; never use service-role key. Obtain a real user access token via Supabase Auth and call /v1/workspaces with Authorization: Bearer token. Workspace creation accepts client-generated UUID for retries. RLS limits reads; no client direct writes except scoped RPC. Frontend login, invitations, project creation, ingestion, additional PRD tables, database integration tests and deployment remain pending. Do not use real customer data yet.
## Architecture decision
Separate v3 directory, Supabase Auth remote token verification, PostgREST with user token and RLS. Synthetic endpoint independent of provider. Dependencies use version ranges until lockfiles generated. API error envelope and pagination not yet complete. No production readiness claim.

## Step 1.4B
Apply both migrations in order. Create test users in Supabase Auth; copy web/.env.example to web/.env.local and configure public URL and anon key. Sign in with an existing account. Workspace and project creation are available; project writes require owner/editor. Run isolation.sql via psql against a disposable Supabase database as administrator; it rolls back. Invitations, signup, membership changes, full schema, lockfiles and hosted integration remain pending. Do not use production data.
