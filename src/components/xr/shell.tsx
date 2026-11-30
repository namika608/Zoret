import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Activity, Bitcoin, BrainCircuit, Building2, Globe2, LayoutDashboard, Menu, Network, Search, X } from "lucide-react";
import { qx } from "@/lib/data";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./primitives";
import { AccountEntry, ChatEntry } from "./entry-points";

export const NAV = [
  { to: "/", label: "Overview", short: "Home", icon: LayoutDashboard },
  { to: "/crypto", label: "Crypto", short: "Crypto", icon: Bitcoin },
  { to: "/onchain", label: "DEX & On-chain", short: "On-chain", icon: Network },
  { to: "/perpetuals", label: "Perpetuals", short: "Perps", icon: Activity },
  { to: "/stocks", label: "Stocks & RWA", short: "Stocks", icon: Building2 },
  { to: "/forex", label: "Forex", short: "FX", icon: Globe2 },
  { to: "/intelligence", label: "AI Intelligence", short: "AI", icon: BrainCircuit },
] as const;

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid size-7 place-items-center rounded-md bg-signal-soft font-display text-sm font-bold text-signal">Z</span>
      <span className="font-display text-[15px] font-semibold tracking-[0.18em]">ZORET</span>
    </Link>
  );
}

function GlobalSearch() {
  const all = useQuery(qx.assets(["crypto", "equity", "rwa", "fx"]));
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [err, setErr] = useState(false);
  const list = all.data?.data ?? [];
  const matches = q ? list.filter((a) => `${a.symbol} ${a.name}`.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];
  const go = (symbol: string) => { setQ(""); setErr(false); nav({ to: "/asset/$symbol", params: { symbol } }); };
  return (
    <form className="relative w-full max-w-sm" role="search"
      onSubmit={(e) => { e.preventDefault(); const m = matches[0]; if (m) go(m.symbol); else setErr(true); }}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-faint" aria-hidden />
      <input value={q} onChange={(e) => { setQ(e.target.value); setErr(false); }} aria-label="Search assets"
        placeholder="Search asset, e.g. NVDA, BTC, EURUSD"
        className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-3 text-xs placeholder:text-faint focus:border-signal focus:outline-none" />
      {(matches.length > 0 || err) && (
        <ul className="absolute left-0 right-0 top-9 z-50 overflow-hidden rounded-md border border-border bg-popover shadow-lg">
          {matches.map((m) => (
            <li key={m.symbol}><button type="button" onClick={() => go(m.symbol)} className="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-muted">
              <span className="font-medium">{m.symbol}</span><span className="truncate pl-3 text-muted-foreground">{m.name}</span></button></li>
          ))}
          {err && matches.length === 0 && <li className="px-3 py-2 text-xs text-muted-foreground">No asset matches “{q}”.</li>}
        </ul>
      )}
    </form>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const linkCls = "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-14 items-center border-b border-border px-4"><Brand /></div>
        <nav aria-label="Primary" className="flex-1 space-y-0.5 p-2">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className={linkCls}
              activeProps={{ className: "bg-signal-soft !text-signal" }}>
              <n.icon className="size-4" aria-hidden />{n.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border p-4 text-[11px] leading-relaxed text-faint">
          <DemoBadge className="mb-2" />
          <p>All figures are a fixed sample snapshot. No live feeds are connected. Not investment advice.</p>
        </div>
      </aside>

      <div className="lg:pl-56">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur">
          <button className="rounded p-1.5 hover:bg-muted lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="size-5" /></button>
          <div className="lg:hidden"><Brand /></div>
          <div className="hidden flex-1 items-center gap-2 md:flex"><ChatEntry /><GlobalSearch /></div>
          <div className="ml-auto flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="hidden items-center gap-1.5 sm:inline-flex"><span className="size-1.5 rounded-full bg-warn" />Feeds: not connected</span>
            <AccountEntry />
          </div>
        </header>
        <div className="flex items-center gap-2 border-b border-border px-4 py-2 md:hidden"><ChatEntry /><GlobalSearch /></div>
        <main className="mx-auto max-w-[1440px] px-4 pb-24 pt-5 md:px-6 lg:pb-10">{children}</main>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button className="absolute inset-0 bg-background/70" aria-label="Close menu" onClick={() => setOpen(false)} />
          <nav className="absolute inset-y-0 left-0 w-64 border-r border-border bg-sidebar p-3">
            <div className="mb-3 flex items-center justify-between px-1"><Brand /><button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded p-1 hover:bg-muted"><X className="size-4" /></button></div>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }} className={linkCls} activeProps={{ className: "bg-signal-soft !text-signal" }}>
                <n.icon className="size-4" aria-hidden />{n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-7 border-t border-border bg-sidebar lg:hidden">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
            className={cn("flex flex-col items-center gap-0.5 py-2 text-[10px] text-faint")} activeProps={{ className: "!text-signal" }}>
            <n.icon className="size-4" aria-hidden />{n.short}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} · Zoret` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · Zoret` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});