# GrowthOS — Growth PM case study
## Challenge
Growth teams need to connect acquisition efficiency, activation friction, retention and experiment outcomes before allocating investment. This independent prototype demonstrates the workflow using synthetic SaaS data, not real customer results.
## Product decisions
Built channel-scoped funnels and economics, all-channel paid cohort heatmap, editable experiment calculator and ICE backlog. Chose transparent calculations over opaque recommendations. Distinguished new MRR from total ARR and monthly revenue/spend from ROAS to prevent misleading conclusions.
## Demo narrative
1. Compare channels and diagnose the largest proportional funnel drop.
2. Inspect paid cohort retention and identify a hypothesis to investigate.
3. Evaluate the default experiment (240/5000 vs 305/5000): 4.8% vs 6.1%, +1.3 percentage points, approximately +27.1% relative lift, p approximately 0.004.
4. Review CAC and attributed new MRR; do not infer incremental causality.
5. Reprioritize an experiment using ICE and export a stakeholder brief.
## Validation
18 engine assertions passed; app syntax checked. Browser tests and customer research pending. Proposed pilot compares timed spreadsheet reviews against the prototype and tests statistical interpretation.
## Next steps
Validate event definitions and attribution windows, add power planning and guardrail metrics, then test live connectors with design partners. No revenue, adoption or business impact claimed.


## V2 decision workflow
Import channel aggregates, diagnose funnel loss, evaluate experiment uncertainty, size a follow-up test, model unit economics, compare acquisition budgets, and move a prioritized experiment into Running. Default test has approximate 95% absolute-lift interval 0.41–2.19 percentage points. Planning a 20% relative lift from 4.8% requires approximately 8,518 users per arm. These are synthetic examples, not achieved outcomes. V2 trades forecast realism for explainability; constant CAC ignores saturation. Board persistence is local only. 35 engine assertions passed; browser and V2 deployment verification pending.
