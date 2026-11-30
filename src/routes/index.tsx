import { createFileRoute } from "@tanstack/react-router";
import { BriefingPanel, NewsPanel } from "@/components/xr/feeds";
import { PriceChart } from "@/components/xr/charts";
import { PageHeader } from "@/components/xr/primitives";
import { meta } from "@/components/xr/shell";
import { AssetsPanel, CrossAssetStrip, DerivativesPanel, FxStrengthPanel, MacroPanel, MoversPanel, SectorsPanel } from "@/components/xr/widgets";

export const Route = createFileRoute("/")({
  head: () => meta("Global overview", "Cross-asset overview of equities, crypto, FX, rates, commodities and derivatives in one terminal."),
  component: Overview,
});

function Overview() {
  return (
    <>
      <PageHeader eyebrow="Global overview" title="Markets at a glance" description="Cross-asset pulse across equities, crypto, FX, rates and commodities. Sample snapshot until verified providers are connected." />
      <CrossAssetStrip />
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <div className="panel p-4 xl:col-span-2"><PriceChart symbol="SPX" title="S&P 500" height={260} /></div>
        <MoversPanel />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <BriefingPanel className="xl:col-span-2" />
        <SectorsPanel />
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <AssetsPanel cls={["crypto", "equity"]} title="Leading assets" subtitle="Largest crypto and equity names by market cap" />
        <div className="grid gap-4">
          <DerivativesPanel compact />
          <FxStrengthPanel />
        </div>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <MacroPanel />
        <NewsPanel />
      </div>
    </>
  );
}