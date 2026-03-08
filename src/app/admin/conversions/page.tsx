import Link from "next/link";

const funnel = [
  { stage: "Site Visitors", value: "120,062", pct: 100 },
  { stage: "Product Views", value: "68,435", pct: 57.0 },
  { stage: "Added to Cart", value: "18,240", pct: 15.2 },
  { stage: "Reached Checkout", value: "8,126", pct: 6.8 },
  { stage: "Completed Purchase", value: "3,842", pct: 3.2 },
];

const conversionBySource = [
  { source: "Direct", visitors: "32,400", rate: "4.1%", orders: 1328 },
  { source: "Organic Search", visitors: "41,200", rate: "3.0%", orders: 1236 },
  { source: "Social Media", visitors: "24,800", rate: "2.4%", orders: 595 },
  { source: "Email", visitors: "12,600", rate: "3.8%", orders: 479 },
  { source: "Paid Ads", visitors: "9,062", rate: "2.2%", orders: 199 },
];

const conversionByDevice = [
  { device: "Mobile", visitors: "72,037", rate: "2.6%", pct: 60 },
  { device: "Desktop", visitors: "38,420", rate: "4.2%", pct: 32 },
  { device: "Tablet", visitors: "9,605", rate: "3.1%", pct: 8 },
];

const weeklyTrend = [
  { week: "W1 Feb", rate: 3.0 },
  { week: "W2 Feb", rate: 3.1 },
  { week: "W3 Feb", rate: 2.9 },
  { week: "W4 Feb", rate: 3.2 },
];

export default function ConversionsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Conversion Rate</h1>
        <p className="text-sm text-[var(--color-muted)]">Current: 3.2% &middot; -0.4% vs previous period</p>
      </div>

      {/* Funnel */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-6">Purchase Funnel</h2>
        <div className="space-y-3">
          {funnel.map((f, i) => (
            <div key={f.stage}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[var(--color-ink)] font-medium">{f.stage}</span>
                <span className="text-[var(--color-muted)]">{f.value} ({f.pct}%)</span>
              </div>
              <div className="h-8 bg-[var(--color-border)]/40 rounded-sm overflow-hidden relative">
                <div
                  className="h-full bg-[var(--color-accent)] rounded-sm transition-all flex items-center justify-end pr-2"
                  style={{ width: `${f.pct}%`, opacity: 1 - i * 0.12 }}
                >
                  {f.pct > 10 && <span className="text-[11px] text-white font-medium">{f.pct}%</span>}
                </div>
              </div>
              {i < funnel.length - 1 && (
                <p className="text-[11px] text-[var(--color-muted)] mt-0.5 ml-1">
                  Drop-off: {(funnel[i].pct - funnel[i + 1].pct).toFixed(1)}%
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* By source */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Traffic Source</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Source</th>
                <th className="text-right pb-2 font-medium">Visitors</th>
                <th className="text-right pb-2 font-medium">Conv. Rate</th>
                <th className="text-right pb-2 font-medium">Orders</th>
              </tr>
            </thead>
            <tbody>
              {conversionBySource.map((c) => (
                <tr key={c.source} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)] font-medium">{c.source}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{c.visitors}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{c.rate}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{c.orders.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* By device */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Device</h2>
          <div className="space-y-4 mb-6">
            {conversionByDevice.map((d) => (
              <div key={d.device}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)] font-medium">{d.device}</span>
                  <span className="text-[var(--color-muted)]">{d.rate} conv. &middot; {d.pct}% traffic</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${d.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4 mt-6">Weekly Trend</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Week</th>
                <th className="text-right pb-2 font-medium">Rate</th>
              </tr>
            </thead>
            <tbody>
              {weeklyTrend.map((w) => (
                <tr key={w.week} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)]">{w.week}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{w.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
