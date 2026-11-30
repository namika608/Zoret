# Market data sources

## Providers found in source

### Binance Spot public market data

Adapter: `src/lib/live/binance.server.ts`

The adapter uses the public market-data host `https://data-api.binance.vision/api/v3` and implements:
- 24-hour ticker/quote
- Major-asset 24-hour overview
- OHLCV candles
- Order-book depth summary

The code uses a short in-memory cache and normalizes quote, candle and depth data. The supported symbols and intervals are constrained in code. This is Spot market data, not derivatives data and not an account/trading integration.

### DEX Screener

Adapter: `src/lib/live/dexscreener.server.ts`

The adapter queries DEX Screener endpoints for token boosts/pairs and normalizes chain, DEX, token, price, volume, liquidity, market-cap/FDV, buy/sell counts and pair metadata. Results are cached in memory.

### GeckoTerminal

Adapter: `src/lib/live/geckoterminal.server.ts`

The project contains a GeckoTerminal pool-search adapter intended to provide pool and liquidity context. Network identifiers include examples such as Ethereum, Solana, Base and BNB Smart Chain in the AI tool description. Verify endpoint behavior and actual network coverage before promising coverage.

## Other references in the source

The chat system prompt mentions daily FX reference rates from ExchangeRate-API in its market snapshot. This is not evidence that a complete live forex feed is available throughout the product.

## Coverage gaps called out by the product roadmap

- Browser-side Binance WebSocket ticker for continuous UI prices.
- Verified chart embeds.
- A keyed provider for spot gold, indices and equities.
- Derivatives funding/open-interest data.
- On-chain wallet flows.
- News.

## Data integrity requirements

Every market figure should carry:
- Provider/source name.
- Fetch timestamp.
- Freshness state and, where available, age.
- Clear unavailable/error state.

Never substitute sample values for live values without a visible sample/demo label. Never imply that PAXG is spot gold; it is a tokenized proxy. Never label Spot order-book data as perpetual futures depth.
