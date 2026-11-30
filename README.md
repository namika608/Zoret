# ZORET

**AI-powered financial market intelligence.**

ZORET is a market research platform for exploring crypto, decentralised exchanges and on-chain activity, perpetual markets, stocks and real-world assets, and forex. Its goal is to help people understand what is moving across markets, inspect supporting data, and ask an AI research agent focused questions.

> **Project status:** Active product build. This repository is the new source-of-truth home for ZORET documentation and, as the source is brought across, application code. The current deployed Lovable project is the reference implementation.

## Start here

- [Product overview](docs/PRODUCT_OVERVIEW.md)
- [Current implementation and verified status](docs/CURRENT_STATE.md)
- [Features and capability boundaries](docs/FEATURES.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Market data sources](docs/DATA_SOURCES.md)
- [AI research agent](docs/AI_AGENT.md)
- [Roadmap](docs/ROADMAP.md)
- [User guide](docs/USER_GUIDE.md)
- [Development setup](docs/DEVELOPMENT.md)
- [Security](SECURITY.md)
- [Contributing](CONTRIBUTING.md)

## Current application

- **Lovable editor:** https://lovable.dev/projects/f06a5ea1-0304-4722-b87f-d76bcd0fec8a
- **Preview:** https://id-preview--f06a5ea1-0304-4722-b87f-d76bcd0fec8a.lovable.app
- **Project name:** Zoret
- **Current audited source revision:** `b1eaaa9d5afd81410995001dac54ffc2116e0d00`

The deployed application is a read-only research product. It does not provide wallet custody, swaps, brokerage, or trade execution.

## Technology

The audited project uses TanStack Start, React 19, TypeScript, Vite, Tailwind CSS, TanStack Router/Query, the Vercel AI SDK-compatible AI package, Supabase client/auth integration, and Vitest. See [Development](docs/DEVELOPMENT.md).

## Important data notice

Not every panel is live. The current codebase contains live market-data adapters for Binance Spot, DEX Screener, and GeckoTerminal, while multiple overview/dashboard panels still use demo/sample providers. Each page or response must communicate source and freshness accurately. See [Current state](docs/CURRENT_STATE.md) and [Data sources](docs/DATA_SOURCES.md).

## Project principles

1. Never present demo or stale values as live market data.
2. Show source, fetch time, and freshness for externally sourced figures.
3. Separate observed data from interpretation.
4. Make uncertainty and unavailable coverage explicit.
5. Keep the product read-only unless a future, separately reviewed product decision changes that boundary.
6. Preserve the existing interface and working functionality during implementation.

## Repository policy

This repository intentionally excludes credentials, environment files, private keys, and production secrets. Do not commit `.env` files or tokens. See [Security](SECURITY.md).

## Status discipline

Documentation distinguishes verified implementation, partial implementation, planned work, and unverified behavior. A feature is not considered complete merely because a route, UI panel, provider adapter, or dependency exists.
