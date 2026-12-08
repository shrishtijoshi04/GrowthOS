# GrowthOS V3 — Measurement and event contract
2026-12-08 | Proposed v1 | Separate customer product events from GrowthOS usage telemetry.
## Customer event schema
Required: event_id (string <=128), external_user_id (pseudonymous <=128), event_name (1–64, lowercase snake_case), occurred_at (UTC ISO8601), schema_version=1. Optional properties object <=8 KB, source label; server assigns project_id, received_at, import_id, dataset_revision. Reject raw email/name/secret fields by policy; no claim automated detection catches all PII. CSV columns same; properties JSON optional. Idempotency key project_id+event_id; canonical payload equality. Example synthetic events: signup_completed, onboarding_completed, trial_started, subscription_started. Customer event names configurable.
## GrowthOS telemetry
Envelope: event_id UUID, workspace_id, project_id where applicable, actor_id pseudonymous, occurred_at UTC, schema_version, is_demo, is_internal, request_id. Server emits durable state-change events after commit (transactional outbox recommended); client view events best effort. No raw uploaded data in telemetry.
| Event | Trigger | Additional properties |
|---|---|---|
| workspace_created | successful creation | workspace_type, eligibility |
| import_validated | committed valid import | import_id, accepted_count, duplicate_count, source |
| import_failed | rejected import | reason_code, row_count |
| insight_viewed | analysis rendered | snapshot_id, analysis_type |
| decision_created | draft committed | decision_id, snapshot_id |
| decision_reviewed | valid review committed | decision_id, revision, outcome, snapshot_id, owner_present |
| experiment_completed | final result committed | experiment_id, result_revision, adequacy_flag |
| brief_shared | successful export/share | report_id, format |
| teammate_joined | invite accepted | role |
| ai_recommendation_evaluated | labeled evaluation | eval_id, supported_claims, total_claims, abstained |
## KPI dictionary
Weekly UTC Monday 00:00 to next Monday exclusive. Exclude demo/internal, dedupe event_id, count distinct entity IDs, report missing data explicitly.
| KPI | Formula / window |
|---|---|
| North Star | distinct decision IDs with valid review in week, complete snapshot/hypothesis/owner/outcome/review time; repeated reviews same week count once |
| Eligible workspaces | non-demo external workspaces with ICP eligibility recorded, existing by week end |
| Weekly active share | eligible workspaces with >=1 reviewed decision / eligible workspaces |
| Decisions per active workspace | North Star / active eligible workspaces; restrict North Star to same eligible population for driver identity |
| Qualified signup conversion | qualified signup sessions / eligible unique visitor sessions in same period; attribution limitations disclosed |
| 7-day activation | eligible new workspaces with valid import then reviewed decision within 168h of creation / eligible new workspaces with full observation window |
| Week-4 retention | activated cohort with review during days 21–28 after activation / activated cohort with full 28-day observation |
| Time to value | median first review timestamp minus first valid import timestamp among activated workspaces; report non-completers separately |
| Evidence quality | reviewed decisions with reproducible snapshot and follow-up / reviewed decisions |
| Import failure | failed import attempts / all completed import attempts |
| AI unsupported claim rate | unsupported claims / evaluated claims; report abstention separately |
| p95 latency | 95th percentile successful analytics request duration; report errors separately |
| Paid conversion / MRR / margin | deferred until billing; N/A not zero |
## Analytics semantics
Funnel: unique users entering stage 1 in selected [start,end); subsequent stages strictly increasing, within same range and configured window from first stage. Choose earliest valid stage path; segment fixed at entry. Step conversion count_i/count_(i-1), overall count_i/count_1. Retention: first observed qualifying start event across available history, cohort UTC week; exact-week return event strictly after start; W0 optional same-week return; denominator original cohort; incomplete periods blank. Warn about left-censored history. Experiment: pooled two-sided z test, alpha default .05, approximate Wald CI with adequate counts (each arm >=10 successes and failures; pooled expected counts >=10); no significance when invalid; fixed horizon, no causal claim for manual observational counts. Sample size equal allocation normal approximation; validate 0<p0,p1<1, 0<alpha,power<1 and finite positive MDE; cap unsupported huge sizes with explicit error.
## Golden fixtures
Funnel: A signup day1 then activate day2; B activate day1 then signup day2; C signup day1 only; D signup then activate same timestamp. Expected 4 entrants, 1 activation, 25%. Duplicate A event no change. Retention: A/B start week1; A returns week2, B not; expected W1 1/2=50%, future blank. Experiment 240/5000 vs 305/5000 -> absolute +1.3pp, relative +27.083%, two-sided p approximately .0042; compare tolerance 0.0002. Zero denominator N/A. These are expected test values, not executed results.
## Validation
Use strategy interview and usability gates; record consent, cohort definition, task time, completion, interpretation, counterexamples. Small samples directional. Instrumentation QA compares committed records with telemetry; retries must not inflate North Star. Version metric changes and never silently rewrite saved snapshots.
