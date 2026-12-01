# GrowthOS | Growth Experimentation & Revenue Intelligence

Identify growth opportunities, validate experiments and allocate investment.

[Live demo (after Pages deployment)](https://shrishtijoshi04.github.io/GrowthOS/) · [PRD](docs/PRD.md) · [Strategy](docs/STRATEGY.md) · [Architecture](docs/ARCHITECTURE.md) · [Case study](docs/CASE_STUDY.md)

## Features
Channel-scoped funnel analytics, paid cohort retention heatmap, editable A/B experiment calculator, first-touch channel economics, deterministic growth recommendations, editable ICE roadmap and executive brief export.

## Run
Open index.html in a modern browser. No API key or dependencies. Synthetic data lives in engine.js. Run `node tests/engine.test.js` for regression tests.

## Validation
18 assertions passed in a JavaScript harness; app syntax passed. Browser and hosted deployment verification pending.

## Limitations
Synthetic aggregate data, no live connectors or persistence. Cohorts are independent all-channel examples. Annualized new MRR is not company ARR; MRR/spend is not standard ROAS. Statistical significance does not establish practical impact or rollout readiness. No actual customer or commercial results claimed.
