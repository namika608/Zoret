# ZORET AI research agent

## Current implementation

The source includes:
- A chat interface using the AI SDK chat transport.
- A server endpoint at `POST /api/chat`.
- Request validation for message arrays.
- An AI gateway call configured with a server-side `LOVABLE_API_KEY`.
- A research-agent instruction set.
- Server-side market tools in `src/lib/live/ai-tools.server.ts`.

## Market tools present

| Tool | Provider | Purpose |
|---|---|---|
| `get_live_quote` | Binance Spot | Current crypto quote and 24-hour context |
| `get_market_overview` | Binance Spot | Snapshot of selected major crypto assets |
| `get_historical_candles` | Binance Spot | OHLCV candles |
| `get_order_book_depth` | Binance Spot | Spot order-book spread and depth summary |
| `get_token_pairs` | DEX Screener | Token/pair discovery and market metrics |
| `get_pool_liquidity` | GeckoTerminal | Pool search and liquidity context |

## Agent response rules in source

The configured instructions require the agent to:
- Fetch live data before making current price, volume, liquidity or pair claims.
- Attribute figures to the provider and fetch time.
- State when data is stale or unavailable.
- Separate observed data from interpretation.
- Avoid guessing unavailable coverage.
- Avoid personalised investment advice and trade execution.

## Important distinction

The separate AI Intelligence page currently describes its briefings as pre-written samples and its research queue as local-only. Do not conflate that static workspace with the implemented conversational chat endpoint.

## Security and reliability requirements

- Keep AI and provider credentials on the server.
- Validate all user input and tool arguments.
- Bound message size, tool output and provider response size.
- Add rate limiting and abuse controls before broad public exposure.
- Make model/provider failures explicit.
- Test tool calls, malformed requests, timeouts, rate limits and stale data.
- Do not claim a tool call succeeded unless a successful provider response was received.
