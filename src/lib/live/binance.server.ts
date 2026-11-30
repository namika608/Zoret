import type { Candle, DepthSummary, Quote } from "./feed-types";
import { cached, getJson, ProviderError } from "./http.server";

// Public market-data-only host (no account or trading endpoints).
const BASE = "https://data-api.binance.vision/api/v3";
const INTERVALS = ["1m", "5m", "15m", "1h", "4h", "1d", "1w"] as const;
export type Interval = (typeof INTERVALS)[number];

/** "btc", "BTC/USDT", "btc-usd" → "BTCUSDT"; defaults quote to USDT. */
export function toBinanceSymbol(input: string): string | null {
  const s = input.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!s || s.length > 20) return null;
  if (/(USDT|USDC|FDUSD|BTC|ETH|EUR|TRY|BRL)$/.test(s) && s.length > 4) return s;
  if (s.endsWith("USD")) return `${s.slice(0, -3)}USDT`;
  return `${s}USDT`;
}

type Ticker = { symbol: string; lastPrice: string; priceChangePercent: string; highPrice: string; lowPrice: string; volume: string; quoteVolume: string; bidPrice: string; askPrice: string; count: number; closeTime: number };

export function normalizeTicker(t: Ticker): Quote {
  const n = Number;
  const q: Quote = { assetId: `binance:${t.symbol}`, symbol: t.symbol, venue: "Binance Spot", priceUsd: n(t.lastPrice), change24hPct: n(t.priceChangePercent), high24h: n(t.highPrice), low24h: n(t.lowPrice), volumeBase24h: n(t.volume), volumeQuote24h: n(t.quoteVolume), bid: n(t.bidPrice) || null, ask: n(t.askPrice) || null, trades24h: t.count };
  if (!Number.isFinite(q.priceUsd) || q.priceUsd <= 0) throw new ProviderError("invalid", "invalid price");
  return q;
}

export function getQuote(input: string) {
  const sym = toBinanceSymbol(input);
  if (!sym) return Promise.resolve({ provider: "binance" as const, data: null, fetchedAt: null, providerTime: null, freshness: "unavailable" as const, ageSeconds: null, error: "invalid_symbol" });
  return cached("binance", `q:${sym}`, 5_000, async () => {
    const t = await getJson<Ticker>("binance", `${BASE}/ticker/24hr?symbol=${sym}`);
    return { data: normalizeTicker(t), providerTime: new Date(t.closeTime).toISOString() };
  });
}

export function getOverview() {
  const syms = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT", "DOGEUSDT", "ADAUSDT", "LINKUSDT", "AVAXUSDT", "PAXGUSDT"];
  return cached("binance", "overview", 15_000, async () => {
    const list = await getJson<Ticker[]>("binance", `${BASE}/ticker/24hr?symbols=${encodeURIComponent(JSON.stringify(syms))}`);
    return { data: list.map(normalizeTicker), providerTime: new Date(Math.max(...list.map((t) => t.closeTime))).toISOString() };
  });
}

export function getCandles(input: string, interval: Interval, limit: number) {
  const sym = toBinanceSymbol(input) ?? "";
  const lim = Math.min(Math.max(limit, 1), 200);
  return cached("binance", `k:${sym}:${interval}:${lim}`, 30_000, async () => {
    const rows = await getJson<[number, string, string, string, string, string][]>("binance", `${BASE}/klines?symbol=${sym}&interval=${interval}&limit=${lim}`);
    const data: Candle[] = rows.map((r) => ({ openTime: new Date(r[0]).toISOString(), open: +r[1], high: +r[2], low: +r[3], close: +r[4], volume: +r[5] }));
    return { data, providerTime: data.at(-1)?.openTime ?? null };
  });
}

export function getDepth(input: string) {
  const sym = toBinanceSymbol(input) ?? "";
  return cached("binance", `d:${sym}`, 5_000, async () => {
    const d = await getJson<{ bids: [string, string][]; asks: [string, string][] }>("binance", `${BASE}/depth?symbol=${sym}&limit=100`);
    const bb = +(d.bids[0]?.[0] ?? 0), ba = +(d.asks[0]?.[0] ?? 0);
    const sum = (l: [string, string][]) => l.reduce((a, [p, q]) => a + +p * +q, 0);
    const data: DepthSummary = { symbol: sym, bestBid: bb, bestAsk: ba, spreadPct: bb ? ((ba - bb) / bb) * 100 : 0, bidDepthQuote: sum(d.bids), askDepthQuote: sum(d.asks), levels: d.bids.length };
    return { data, providerTime: null };
  });
}