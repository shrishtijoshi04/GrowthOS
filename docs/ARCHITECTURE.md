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


## V2 architecture and QA
Pure engine adds interval, sampleSize, economics, simulate and parseGrowthCSV. Wald interval uses unpooled standard error; sample size uses normal approximation with equal arms, 5% two-sided alpha and 80% power. LTV = monthly ARPU × gross margin / monthly churn; payback = CAC / monthly gross profit. Budget model assumes constant paid/spend and MRR/paid. CSV required fields: name,visits,signup,active,trial,paid,spend,mrr; max 2 MB and 500 unique channels. Board stored under growthos-plans-v2 in localStorage; unavailable storage falls back to session edits. 35 assertions passed in JS harness; app syntax passed. Browser checks pending: import/reset, zero-count dataset, channel scope, cohort click, interval and sample size, economics invalid input, budget edits, board add/move/remove/reload, report and mobile layout.
