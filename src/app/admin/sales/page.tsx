import Link from "next/link";

const monthlySales = [
  { month: "Sep 2025", orders: 253, units: 487, revenue: 82000, refunds: 5200 },
  { month: "Oct 2025", orders: 298, units: 561, revenue: 96000, refunds: 6100 },
  { month: "Nov 2025", orders: 378, units: 724, revenue: 124000, refunds: 8400 },
  { month: "Dec 2025", orders: 572, units: 1104, revenue: 189000, refunds: 14200 },
  { month: "Jan 2026", orders: 436, units: 842, revenue: 142000, refunds: 10800 },
  { month: "Feb 2026", orders: 482, units: 928, revenue: 158000, refunds: 11400 },
];

const dailySales = [
  { day: "Mon Feb 23", orders: 68, revenue: 22040 },
  { day: "Tue Feb 24", orders: 72, revenue: 23560 },
  { day: "Wed Feb 25", orders: 65, revenue: 20800 },
  { day: "Thu Feb 26", orders: 78, revenue: 25480 },
  { day: "Fri Feb 27", orders: 84, revenue: 28120 },
  { day: "Sat Feb 28", orders: 56, revenue: 18200 },
];

const salesByCategory = [
  { category: "Women", units: 1842, revenue: 485200, avgPrice: 263 },
  { category: "Men", units: 1468, revenue: 362400, avgPrice: 247 },
  { category: "Kids", units: 1124, revenue: 198600, avgPrice: 177 },
  { category: "Beauty", units: 1212, revenue: 202120, avgPrice: 167 },
];

const maxRevenue = Math.max(...monthlySales.map((m) => m.revenue));

export default function SalesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Sales</h1>
        <p className="text-sm text-[var(--color-muted)]">5,646 total units sold &middot; 2,419 orders &middot; Last 6 months</p>
      </div>

      {/* Monthly chart + table */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Monthly Breakdown</h2>
        <div className="flex items-end gap-3 h-44 mb-6">
          {monthlySales.map((m) => (
            <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full relative group" style={{ height: `${(m.revenue / maxRevenue) * 100}%` }}>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {m.orders} orders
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
              <th className="text-right pb-2 font-medium">Orders</th>
              <th className="text-right pb-2 font-medium">Units</th>
              <th className="text-right pb-2 font-medium">Revenue</th>
              <th className="text-right pb-2 font-medium">Refunds</th>
              <th className="text-right pb-2 font-medium">Net</th>
            </tr>
          </thead>
          <tbody>
            {monthlySales.map((m) => (
              <tr key={m.month} className="border-t border-[var(--color-border)]">
                <td className="py-2.5 text-[var(--color-ink)]">{m.month}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{m.orders}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{m.units.toLocaleString()}</td>
                <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">R {m.revenue.toLocaleString()}</td>
                <td className="py-2.5 text-right text-red-500">R {m.refunds.toLocaleString()}</td>
                <td className="py-2.5 text-right font-medium text-green-600">R {(m.revenue - m.refunds).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily this week */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">This Week (Daily)</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Day</th>
                <th className="text-right pb-2 font-medium">Orders</th>
                <th className="text-right pb-2 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {dailySales.map((d) => (
                <tr key={d.day} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)]">{d.day}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{d.orders}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">R {d.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* By category */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Sales by Category</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Category</th>
                <th className="text-right pb-2 font-medium">Units</th>
                <th className="text-right pb-2 font-medium">Revenue</th>
                <th className="text-right pb-2 font-medium">Avg Price</th>
              </tr>
            </thead>
            <tbody>
              {salesByCategory.map((c) => (
                <tr key={c.category} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)] font-medium">{c.category}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{c.units.toLocaleString()}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">R {c.revenue.toLocaleString()}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">R {c.avgPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
