# GrowthOS product requirements
## Problem and audience
Hypothesis: growth PMs at early-stage B2B SaaS companies spend too much time reconciling acquisition, retention and experiment spreadsheets. Primary persona: growth PM; secondary: founder and marketing operations lead.
## MVP requirements
| Requirement | Acceptance criterion |
|---|---|
| Funnel | Five ordered stages; channel filter updates counts and step conversion |
| Retention | Original paid cohort denominator; future periods blank; cell drilldown shows counts |
| Experiments | Validate integer counts; calculate absolute and relative lift and two-sided pooled z-test; flag small expected counts |
| Attribution | First-touch new MRR, acquisition spend, CAC and monthly revenue/spend proxy |
| Recommendations | Identify largest proportional funnel loss and lowest observed CAC; include validation caveats |
| Roadmap | Editable 1–10 ICE inputs rerank experiments |
| Reporting | Download scoped funnel, economics, experiment and ICE summary |
## Non-goals
Live CRM integrations, causal attribution, total-company ARR/churn, user authentication, persistent data, sequential experimentation.
## Success hypotheses
Five-minute first growth review; 30% reduction in review preparation time vs spreadsheets; four of five pilot users correctly interpret significance and CAC. No measured customer outcomes yet.
## Risks
Selection bias, sample ratio mismatch, repeated peeking, confounding, inconsistent attribution windows and overoptimizing CAC. Validate with randomized assignment, predefined metrics and horizon, guardrails, incremental tests and consistent cohort definitions.


## V2 acceptance criteria
Import unique channel rows with nonnegative finite metrics and monotonic integer funnel counts; reject invalid files without replacing current data. Display approximate Wald interval only when observed success/failure counts are adequate. Plan equal-arm sample size for baseline and relative MDE. Calculate gross-profit LTV and CAC payback from explicit assumptions. Project spend at constant observed efficiency, flag missing baseline. Add, remove, reprioritize and move experiments between Backlog, Running and Completed; persist board locally. Export current scenario and board. No shared storage or live connectors.
