let cache: { at: number; text: string } | null = null;

async function fx(): Promise<string> {
  const r = await fetch("https://open.er-api.com/v6/latest/USD", { signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(`fx ${r.status}`);
  const d = (await r.json()) as { rates: Record<string, number>; time_last_update_utc: string };
  const pick = ["EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "CNY", "NGN", "UGX", "KES"];
  return `USD reference rates (updated ${d.time_last_update_utc}, daily, not tick data):\n` + pick.map((c) => `USD/${c}: ${d.rates[c]}`).join(", ");
}

/** Builds a plain-text live snapshot for the agent; each source fails independently. */
export async function buildLiveContext(): Promise<string> {
  if (cache && Date.now() - cache.at < 30_000) return cache.text;
  const [f] = await Promise.allSettled([fx()]);
  const part = (name: string, r: PromiseSettledResult<string>) => `## ${name}\n${r.status === "fulfilled" ? r.value : "UNAVAILABLE right now — do not guess these values."}`;
  const text = `LIVE MARKET SNAPSHOT fetched ${new Date().toISOString()}\n${part("Forex (ExchangeRate-API)", f)}\nCrypto and DEX: use the tools. Not covered live: equities, indices, commodities futures, rates, derivatives funding/OI, news.`;
  cache = { at: Date.now(), text };
  return text;
}