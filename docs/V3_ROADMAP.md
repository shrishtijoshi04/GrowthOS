# GrowthOS V3 — Prioritization and delivery roadmap
2026-12-08 | Proposed | Dependencies and estimates subject to engineering discovery.
## RICE
Reach = assumed teams benefiting per quarter in a 20-team hypothetical cohort; impact 3 massive, 2 high, 1 medium, 0.5 low; confidence decimal; effort person-weeks. Score = reach × impact × confidence / effort. Not measured demand; security and dependencies override score.
| Epic | Reach | Impact | Confidence | Effort | Score | Priority |
|---|---:|---:|---:|---:|---:|---|
| Sandbox DATA-01 |20|2|0.9|0.5|72|P0|
| Decisions DEC-01–03 |18|3|0.8|2|21.6|P0|
| Reporting REP-01 |16|1|0.8|1|12.8|P0|
| Funnels FUN-01–02 |18|3|0.8|2|21.6|P0|
| Retention RET-01–02 |16|2|0.8|2|12.8|P0|
| Auth AUTH-01–03 |20|3|0.9|2|27|P0|
| Ingestion DATA-02–04 |20|3|0.8|3|16|P0|
| Experiments EXP-01–03 |14|2|0.8|2|11.2|P0|
| Statistical safeguards EXP-04 |12|2|0.7|1.5|11.2|P1|
| Revenue REV-01 |12|1|0.7|1.5|5.6|P1|
| AI AI-01 |12|2|0.5|3|4|P1|
| Connector INT-01 |10|2|0.5|3|3.33|P1|
| Feature flags |6|1|0.4|4|0.6|P2|
## Milestones (relative, not promised dates)
M0 foundation: baseline tag/branch, run V2 tests, CI, ADRs, schema/auth, sandbox. Exit: reproducible setup and tenant tests. M1 data/analytics: DATA, FUN, RET; exit golden fixtures, import atomicity, provenance. M2 decision workflow: DEC, EXP, REP; exit complete review journey, regression, accessibility and deployment smoke. M2 is P0 MVP. M3 intelligence: EXP-04, REV, AI, selected connector; exit evaluation and privacy gates. M4 portfolio/pilot: verified demo, case study, permitted user research; pilot gates in PRD. Dependencies M0 -> M1 -> M2 -> M3; validation may start with synthetic prototype before M1. No calendar commitment; P0 RICE effort totals 14.5 person-weeks before QA/contingency, not a solo delivery promise.
## Risk register
| Risk | Likelihood/impact | Mitigation / owner role | Trigger |
|---|---|---|---|
| Scope creep | H/H | PM defer P1/P2 | P0 exit slips |
| Incorrect metrics | M/H | Engineer golden fixtures and versioned definitions | Any mismatch |
| Tenant leakage | M/Critical | Engineer RLS and negative tests; block release | Any disclosure |
| Poor input data | H/H | Engineer atomic validation and provenance | Rejected import |
| Weak demand | H/H | PM discovery gates; narrow or pivot | <6/10 recurring pain |
| AI unsupported claims | H/H | Engineer evidence validation and abstention | Eval below target |
| Low experiment volume | H/M | PM planning/descriptive mode | Insufficient counts |
| Cost/latency | M/M | Engineer limits and monitoring | Budget breach |
| Legacy regression | M/H | Engineer preserve main and run tests | Failed smoke |
| Unauthorized data/activity | M/H | PM consent, deidentification, authorization review | Before pilot |
## QA traceability
AUTH/DATA -> API integration, isolation, idempotency; FUN/RET -> golden fixtures and boundary unit tests; DEC/EXP -> state transition, concurrency and statistical tests; REP -> export parity and formula injection; AI -> labeled evaluation and adversarial isolation; all P0 -> browser journey, accessibility, performance and rollback. Track each story ID in test names or release checklist. No tests executed by this documentation change.
