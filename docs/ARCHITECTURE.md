# Architecture and QA
```mermaid
flowchart LR
 A[Synthetic channel and cohort data] --> B[Pure analytics engine]
 C[Experiment and ICE inputs] --> B
 B --> D[Browser dashboard]
 B --> E[Executive text export]
```
Static HTML/CSS/JavaScript; engine.js contains pure calculations and sample data; app.js renders DOM and handles controls. No dependencies, credentials, server or persistence.
## Metric definitions
Step conversion = current stage / previous stage; visitor-to-paid = new paid / visitors. CAC = acquisition spend / new paid. New MRR is first-touch attributed recurring revenue of newly acquired customers; annualized new MRR = 12 × new MRR, not company ARR. Monthly MRR/spend is not standard lifetime or campaign ROAS. Retention = retained original subscribers / initial paid cohort size; cohort dataset is independent of acquisition-period channel aggregates and not filterable by channel.
## Experiment methodology
Two-sided pooled proportion z-test, approximate normal CDF; fixed horizon, independent randomized users, no repeated peeking. Expected counts below five flag unreliable approximation. No sample ratio mismatch test, multiple-testing adjustment, power calculation or guardrail data. Significance is not a rollout decision.
## Tests
18 assertions passed in a JavaScript harness against published engine; app syntax passed. Run node tests/engine.test.js. Browser checks pending: channel filter, cohort cell, valid and invalid experiment counts, ICE edit, export, responsive layout and keyboard navigation. Deployment pending.
