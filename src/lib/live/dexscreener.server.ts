import { getJson as httpGet, ProviderError } from "./http.server";
import type { DexToken } from "./dex-types";

const BASE = "https://api.dexscreener.com";
const cache = new Map<string, { at: number; data: DexToken[] }>();
const TTL = 20_000;

type Pair = {
  chainId: string; dexId: string; url: string; pairAddress: string;
  baseToken: { address: string; name: string; symbol: string };
  quoteToken: { symbol: string };
  priceUsd?: string;
  txns?: { h24?: { buys: number; sells: number } };
  volume?: { h24?: number; h1?: number };
  priceChange?: { h1?: number; h24?: number };
  liquidity?: { usd?: number };
  fdv?: number; marketCap?: number; pairCreatedAt?: number;
  info?: { imageUrl?: string };
};

async function getJson<T>(path: string): Promise<T> {
  try { return await httpGet<T>("dexscreener", BASE + path); }
  catch (e) { throw new Error(e instanceof ProviderError && e.kind === "rate_limited" ? "rate_limited" : "unavailable"); }
}

export function normalizePairs(pairs: Pair[]): DexToken[] {
  const best = new Map<string, Pair>();
  for (const p of pairs) {
    if (!p.priceUsd || !p.baseToken?.address) continue;
    const k = `${p.chainId}:${p.baseToken.address.toLowerCase()}`;
    const cur = best.get(k);
    if (!cur || (p.liquidity?.usd ?? 0) > (cur.liquidity?.usd ?? 0)) best.set(k, p);
  }
  return [...best.values()].map((p) => ({
    id: `${p.chainId}:${p.pairAddress}`,
    chain: p.chainId, dex: p.dexId, url: p.url,
    symbol: p.baseToken.symbol, name: p.baseToken.name, quote: p.quoteToken?.symbol ?? "",
    address: p.baseToken.address,
    priceUsd: Number(p.priceUsd),
    change1h: p.priceChange?.h1 ?? 0, change24h: p.priceChange?.h24 ?? 0,
    volume24h: p.volume?.h24 ?? 0, liquidityUsd: p.liquidity?.usd ?? 0,
    marketCap: p.marketCap ?? p.fdv ?? 0,
    buys24h: p.txns?.h24?.buys ?? 0, sells24h: p.txns?.h24?.sells ?? 0,
    createdAt: p.pairCreatedAt ?? null, imageUrl: p.info?.imageUrl ?? null,
  }));
}

async function trending(): Promise<DexToken[]> {
  const boosts = await getJson<{ chainId: string; tokenAddress: string }[]>("/token-boosts/top/v1");
  const byChain = new Map<string, string[]>();
  for (const b of boosts) {
    const l = byChain.get(b.chainId) ?? [];
    if (l.length < 30 && !l.includes(b.tokenAddress)) l.push(b.tokenAddress);
    byChain.set(b.chainId, l);
  }
  const results = await Promise.all([...byChain].map(([c, a]) => getJson<Pair[]>(`/tokens/v1/${c}/${a.join(",")}`).catch(() => [] as Pair[])));
  return normalizePairs(results.flat());
}

export async function fetchDexTokens(q: string): Promise<DexToken[]> {
  const key = q || "__trending";
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL) return hit.data;
  const data = q
    ? normalizePairs((await getJson<{ pairs: Pair[] | null }>(`/latest/dex/search?q=${encodeURIComponent(q)}`)).pairs ?? [])
    : await trending();
  data.sort((a, b) => b.volume24h - a.volume24h);
  cache.set(key, { at: Date.now(), data });
  return data;
}