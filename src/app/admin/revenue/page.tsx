import Link from "next/link";

const monthlyRevenue = [
  { month: "Sep 2025", revenue: 82000, orders: 253, avgOrder: 324 },
  { month: "Oct 2025", revenue: 96000, orders: 298, avgOrder: 322 },
  { month: "Nov 2025", revenue: 124000, orders: 378, avgOrder: 328 },
  { month: "Dec 2025", revenue: 189000, orders: 572, avgOrder: 330 },
  { month: "Jan 2026", revenue: 142000, orders: 436, avgOrder: 326 },
  { month: "Feb 2026", revenue: 158000, orders: 482, avgOrder: 328 },
];

const byCategory = [
  { category: "Women", revenue: 485200, pct: 38.9, growth: "+14.2%", topItem: "Cashmere Sweater" },
  { category: "Men", revenue: 362400, pct: 29.0, growth: "+9.8%", topItem: "Classic Oxford Shirt" },
  { category: "Beauty", revenue: 202120, pct: 16.2, growth: "+18.6%", topItem: "Eau de Parfum" },
  { category: "Kids", revenue: 198600, pct: 15.9, growth: "+6.1%", topItem: "Kids Hoodie" },
];

const byStore = [
  { store: "COS", revenue: 298400, pct: 23.9 },
  { store: "Everlane", revenue: 224800, pct: 18.0 },
  { store: "Reformation", revenue: 198600, pct: 15.9 },
  { store: "Suitsupply", revenue: 186200, pct: 14.9 },
  { store: "Patagonia", revenue: 142100, pct: 11.4 },
  { store: "Others", revenue: 198220, pct: 15.9 },
];

const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue));

export default function RevenuePage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Revenue</h1>
        <p className="text-sm text-[var(--color-muted)]">Total: R 1,248,320 &middot; +12.4% vs previous period</p>
      </div>

      {/* Monthly trend */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Monthly Revenue</h2>
        <div className="flex items-end gap-3 h-44 mb-6">
          {monthlyRevenue.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full relative group" style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  R {(m.revenue / 1000).toFixed(0)}k
                </div>
                <div className="w-full h-full bg-[var(--color-accent)] rounded-t-sm" />
              </div>
              <span className="text-[11px] text-[var(--color-muted)]">{m.month.split(" ")[0]}</span>
            </div>
          ))}
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
              <th className="text-left pb-2 font-medium">Month</th>
              <th className="text-right pb-2 font-medium">Revenue</th>
              <th className="text-right pb-2 font-medium">Orders</th>
              <th className="text-right pb-2 font-medium">Avg Order</th>
            </tr>
          </thead>
          <tbody>
            {monthlyRevenue.map((m) => (
              <tr key={m.month} className="border-t border-[var(--color-border)]">
                <td className="py-2.5 text-[var(--color-ink)]">{m.month}</td>
                <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">R {m.revenue.toLocaleString()}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{m.orders}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">R {m.avgOrder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By category */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Category</h2>
          <div className="space-y-4">
            {byCategory.map((c) => (
              <div key={c.category}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)] font-medium">{c.category}</span>
                  <span className="text-[var(--color-muted)]">R {(c.revenue / 1000).toFixed(0)}k &middot; {c.pct}%</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden mb-1">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${c.pct}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-[var(--color-muted)]">
                  <span>Top: {c.topItem}</span>
                  <span className="text-green-600">{c.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By store */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Store</h2>
          <div className="space-y-4">
            {byStore.map((s) => (
              <div key={s.store}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)] font-medium">{s.store}</span>
                  <span className="text-[var(--color-muted)]">R {(s.revenue / 1000).toFixed(0)}k &middot; {s.pct}%</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${s.pct * 2.5}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
