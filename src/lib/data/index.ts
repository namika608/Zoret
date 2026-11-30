import { queryOptions } from "@tanstack/react-query";
import { demoProvider } from "./demo-provider";
import type { AssetClass, MarketDataProvider, NewsItem, Range } from "./types";

/** Swap this binding for a verified provider; UI only depends on the MarketDataProvider interface. */
export const provider: MarketDataProvider = demoProvider;

const q = <T,>(key: unknown[], fn: () => Promise<T>) => queryOptions({ queryKey: key, queryFn: fn, staleTime: 60_000 });

export const qx = {
  crossAsset: () => q(["cross"], () => provider.getCrossAsset()),
  assets: (cls: AssetClass | AssetClass[]) => q(["assets", cls], () => provider.getAssets(cls)),
  asset: (s: string) => q(["asset", s], () => provider.getAsset(s)),
  series: (s: string, r: Range) => q(["series", s, r], () => provider.getSeries(s, r)),
  movers: () => q(["movers"], () => provider.getMovers()),
  derivatives: () => q(["deriv"], () => provider.getDerivatives()),
  dex: () => q(["dex"], () => provider.getDexStats()),
  wallets: () => q(["wallets"], () => provider.getWalletMoves()),
  news: (c?: NewsItem["category"]) => q(["news", c ?? "all"], () => provider.getNews(c)),
  sectors: () => q(["sectors"], () => provider.getSectors()),
  fxStrength: () => q(["fxs"], () => provider.getCurrencyStrength()),
  macro: () => q(["macro"], () => provider.getMacroCalendar()),
  insights: (area?: string) => q(["insights", area ?? "all"], () => provider.getInsights(area)),
};
export * from "./types";