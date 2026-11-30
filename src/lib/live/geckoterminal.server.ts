import type { Pool } from "./feed-types";
import { cached, getJson } from "./http.server";

const BASE = "https://api.geckoterminal.com/api/v2";
type GtPool = { id: string; attributes: { address: string; name: string; base_token_price_usd: string | null; reserve_in_usd: string | null; fdv_usd: string | null; pool_created_at: string | null; volume_usd?: { h24?: string }; price_change_percentage?: { h24?: string } }; relationships?: { base_token?: { data?: { id: string } }; dex?: { data?: { id: string } }; network?: { data?: { id: string } } } };

export function normalizeGtPools(list: GtPool[], network?: string): Pool[] {
  return list.filter((p) => p.attributes.base_token_price_usd).map((p) => {
    const chain = p.relationships?.network?.data?.id ?? network ?? p.id.split("_")[0] ?? "";
    const base = p.relationships?.base_token?.data?.id ?? "";
    return {
      poolId: p.id, chain, dex: p.relationships?.dex?.data?.id ?? "", name: p.attributes.name,
      baseSymbol: p.attributes.name.split(" / ")[0] ?? "", baseAddress: base.split("_").slice(1).join("_"),
      priceUsd: Number(p.attributes.base_token_price_usd), liquidityUsd: Number(p.attributes.reserve_in_usd ?? 0),
      volume24hUsd: Number(p.attributes.volume_usd?.h24 ?? 0), change24hPct: Number(p.attributes.price_change_percentage?.h24 ?? 0),
      fdvUsd: p.attributes.fdv_usd ? Number(p.attributes.fdv_usd) : null, createdAt: p.attributes.pool_created_at,
      url: `https://www.geckoterminal.com/${chain}/pools/${p.attributes.address}`,
    };
  });
}

/** Free tier ~30 req/min, so cache for 60s. */
export function searchPools(query: string, network?: string) {
  const q = query.trim().slice(0, 80);
  return cached("geckoterminal", `s:${network ?? ""}:${q.toLowerCase()}`, 60_000, async () => {
    const url = `${BASE}/search/pools?query=${encodeURIComponent(q)}${network ? `&network=${encodeURIComponent(network)}` : ""}`;
    const r = await getJson<{ data: GtPool[] }>("geckoterminal", url);
    return { data: normalizeGtPools(r.data, network).slice(0, 15), providerTime: null };
  });
}