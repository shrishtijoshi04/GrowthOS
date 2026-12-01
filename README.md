# GrowthOS | Growth Experimentation & Revenue Intelligence

Identify growth opportunities, validate experiments and allocate investment.

[Live demo](https://shrishtijoshi04.github.io/GrowthOS/) · [PRD](docs/PRD.md) · [Strategy](docs/STRATEGY.md) · [Architecture](docs/ARCHITECTURE.md) · [Case study](docs/CASE_STUDY.md)

[Customer journey map](https://github.com/shrishtijoshi04/shrishtijoshi04/blob/main/journeys/growthos.md)

[Growth strategy and experimentation frameworks](https://github.com/shrishtijoshi04/shrishtijoshi04/blob/main/growth/README.md)

## Product preview

[![GrowthOS dashboard](growthos-dashboard.png)](https://shrishtijoshi04.github.io/GrowthOS/)

*Application dashboard with synthetic demonstration data. Click the screenshot to launch the live workspace.*

## Features
Channel-scoped funnel analytics, paid cohort retention heatmap, editable A/B experiment calculator, first-touch channel economics, deterministic growth recommendations, editable ICE roadmap and executive brief export.

## Run
Open index.html in a modern browser. No API key or dependencies. Synthetic data lives in engine.js. Run `node tests/engine.test.js` for regression tests.

## Validation
18 assertions passed in a JavaScript harness; app syntax passed. Browser and hosted deployment verification pending.

## Limitations
Synthetic aggregate data, no live connectors or shared persistence. Cohorts are independent all-channel examples. Annualized new MRR is not company ARR; MRR/spend is not standard ROAS. Statistical significance does not establish practical impact or rollout readiness. No actual customer or commercial results claimed.


## V2 release
Validated channel CSV import with sample template, approximate 95% absolute-lift confidence intervals, sample-size planning (80% power, 5% alpha), gross-profit LTV/CAC and payback, linear budget simulator, browser-local experiment board with editable ICE and status, and expanded executive brief. 35 engine assertions passed in a JS harness; app syntax checked. V2 hosted and browser tests pending. Imported channel aggregates and scenario inputs are session-only; experiment board persists locally. Retention remains independent demo data.
