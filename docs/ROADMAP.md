# Roadmap

This roadmap is based on the current source inventory and the roadmap file inside the Lovable project. Items are ordered by dependency and product risk, not by a promised delivery date.

## Phase 1 — Establish a reliable source of truth

- [ ] Mirror the complete application source into this repository.
- [ ] Exclude secrets and generated/private environment files.
- [ ] Establish reproducible install, build, lint and test commands.
- [ ] Add CI checks and document required environment variables without values.
- [ ] Record a source revision and a verified feature inventory.

## Phase 2 — Make market data trustworthy

- [ ] Trace every dashboard panel to its real provider.
- [ ] Replace demo values only when a verified provider is available.
- [ ] Add visible source, timestamp and freshness labels consistently.
- [ ] Add browser-side Binance WebSocket ticker for continuous UI prices.
- [ ] Verify chart embeds in the browser.
- [ ] Add a provider for equities, indices and spot gold after selection and key setup.
- [ ] Add automated tests for provider errors, caching, stale responses and normalization.

## Phase 3 — Expand research coverage

- [ ] Add derivatives funding and open-interest coverage.
- [ ] Add verified on-chain wallet-flow data.
- [ ] Add attributed market/news feeds.
- [ ] Improve cross-market context without presenting unsupported correlations as facts.
- [ ] Connect the AI Intelligence briefing workflow to a real model and sourced data.
- [ ] Persist research questions and conversations only after privacy and retention behavior is designed.

## Phase 4 — Production hardening

- [ ] Review authentication flows end-to-end.
- [ ] Add server-side rate limiting and abuse protection.
- [ ] Add structured observability without logging secrets or unnecessary personal data.
- [ ] Add accessibility, responsive and performance checks.
- [ ] Complete security review and deployment runbook.

## Not in current scope

Wallet custody, token swaps, brokerage, and automated trade execution are not part of the current read-only research boundary.
