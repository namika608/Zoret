# Features and capability boundaries

This page describes the product surface and distinguishes implementation from completeness.

| Area | Current evidence in source | Status |
|---|---|---|
| Global overview | Cross-asset dashboard panels and S&P 500 chart are rendered; page calls the snapshot sample data | UI present; sample-backed |
| Crypto | Crypto route, BTC/ETH chart panels, asset list, derivatives and news panels | UI present; data sources need panel-level verification |
| DEX & on-chain | Live DEX token component plus DEX, wallet-movement and news panels | DEX provider adapter present; other panels require verification |
| Perpetuals | Dedicated route and derivatives panel components | UI present; live coverage not established |
| Stocks & RWA | Dedicated route and asset category support | UI present; live provider coverage not established |
| Forex | Dedicated route and FX strength panel | UI present; roadmap calls for additional providers |
| AI chat | Chat UI, server endpoint, AI gateway integration, server-side market tools | Implemented in source; runtime/provider verification still required |
| AI Intelligence | Briefing cards and local question queue | Sample/static; model-backed research workflow not connected |
| Asset details | Dynamic asset route | Present; complete behavior needs audit |
| Authentication | Account entry point and Supabase/Lovable auth integration files | Integration present; end-to-end flow needs verification |
| Watchlist | Watchlist utility exists in source | Persistence and user experience need verification |

## Read-only boundary

The current product is a research interface. The source explicitly describes on-chain intelligence as read-only and the AI system instructions prohibit trade execution. Do not add wallet signing, custody, swaps, or brokerage execution without a separate product and security review.

## Completion standard

A feature is complete only when the user flow works, errors and empty states are handled, data claims are sourced and fresh, automated tests cover critical logic, and the behavior has been verified in the intended deployment environment.
