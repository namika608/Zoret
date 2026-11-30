import { tool } from "ai";
import { z } from "zod";
import { getCandles, getDepth, getOverview, getQuote } from "./binance.server";
import { fetchDexTokens } from "./dexscreener.server";
import { searchPools } from "./geckoterminal.server";
import { cached } from "./http.server";
import type { DexToken } from "./dex-types";

function dexSearch(q: string) {
  return cached<DexToken[]>("dexscreener", `s:${q.toLowerCase()}`, 20_000, async () => ({ data: (await fetchDexTokens(q)).slice(0, 12), providerTime: null }));
}

/** Server-side market-data tools exposed to the Zoret agent. Every result carries provider, fetchedAt and freshness. */
export const marketTools = {
  get_live_quote: tool({
    description: "Current spot quote from Binance Spot public market data for a crypto symbol (e.g. BTC, ETH, SOL, BTCUSDT, ETHBTC). Includes 24h change, high/low, volume, bid/ask.",
    inputSchema: z.object({ symbol: z.string().min(1).max(20) }),
    execute: async ({ symbol }) => getQuote(symbol),
  }),
  get_market_overview: tool({
    description: "Binance Spot 24h snapshot for major crypto (BTC, ETH, SOL, BNB, XRP, DOGE, ADA, LINK, AVAX, PAXG tokenized gold).",
    inputSchema: z.object({}),
    execute: async () => getOverview(),
  }),
  get_historical_candles: tool({
    description: "OHLCV candles from Binance Spot for a crypto symbol.",
    inputSchema: z.object({ symbol: z.string().min(1).max(20), interval: z.enum(["1m", "5m", "15m", "1h", "4h", "1d", "1w"]).default("1h"), limit: z.number().int().min(1).max(200).default(48) }),
    execute: async ({ symbol, interval, limit }) => getCandles(symbol, interval, limit),
  }),
  get_order_book_depth: tool({
    description: "Binance Spot order book summary (best bid/ask, spread, top-100-level depth in quote currency).",
    inputSchema: z.object({ symbol: z.string().min(1).max(20) }),
    execute: async ({ symbol }) => getDepth(symbol),
  }),
  get_token_pairs: tool({
    description: "DEX pairs for a token name, symbol or contract address from DEX Screener (price, liquidity, 24h volume, buys/sells, chain, dex). Use query '' for trending boosted tokens.",
    inputSchema: z.object({ query: z.string().max(80) }),
    execute: async ({ query }) => query.trim() ? dexSearch(query.trim()) : dexSearch(""),
  }),
  get_pool_liquidity: tool({
    description: "On-chain pools from GeckoTerminal (liquidity/reserve USD, 24h volume, price, FDV). Optional network id e.g. eth, solana, base, bsc. Use as second source/fallback to DEX Screener.",
    inputSchema: z.object({ query: z.string().min(1).max(80), network: z.string().max(30).optional() }),
    execute: async ({ query, network }) => searchPools(query, network),
  }),
};