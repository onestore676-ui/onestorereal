import Link from "next/link";

const monthlySales = [
  { month: "Sep 2025", orders: 86, units: 164, revenue: 28400, commission: 24140 },
  { month: "Oct 2025", orders: 102, units: 192, revenue: 32600, commission: 27710 },
  { month: "Nov 2025", orders: 118, units: 228, revenue: 38200, commission: 32470 },
  { month: "Dec 2025", orders: 168, units: 324, revenue: 52800, commission: 44880 },
  { month: "Jan 2026", orders: 114, units: 218, revenue: 36400, commission: 30940 },
  { month: "Feb 2026", orders: 128, units: 246, revenue: 41200, commission: 35020 },
];

const byProduct = [
  { product: "Classic Oxford Shirt", units: 354, revenue: 31506, pct: 20.3 },
  { product: "Canvas Sneakers", units: 268, revenue: 23852, pct: 15.4 },
  { product: "Chino Trousers", units: 246, revenue: 23370, pct: 15.1 },
  { product: "Wool Overcoat", units: 84, revenue: 26880, pct: 17.3 },
  { product: "Cotton Hoodie", units: 142, revenue: 13490, pct: 8.7 },
  { product: "Denim Jacket", units: 98, revenue: 14210, pct: 9.2 },
  { product: "Linen Shorts", units: 186, revenue: 12090, pct: 7.8 },
  { product: "Merino Polo", units: 124, revenue: 9672, pct: 6.2 },
];

const maxRevenue = Math.max(...monthlySales.map((m) => m.revenue));

export default function VendorSalesPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Sales</h1>
        <p className="text-sm text-[var(--color-muted)]">R 224,800 total revenue &middot; R 191,080 earned (85% commission)</p>
      </div>

      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Monthly Breakdown</h2>
        <div className="flex items-end gap-3 h-44 mb-6">
          {monthlySales.map((m) => (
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
              <th className="text-right pb-2 font-medium">Orders</th>
              <th className="text-right pb-2 font-medium">Units</th>
              <th className="text-right pb-2 font-medium">Revenue</th>
              <th className="text-right pb-2 font-medium">Your Earnings</th>
            </tr>
          </thead>
          <tbody>
            {monthlySales.map((m) => (
              <tr key={m.month} className="border-t border-[var(--color-border)]">
                <td className="py-2.5 text-[var(--color-ink)]">{m.month}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{m.orders}</td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{m.units}</td>
                <td className="py-2.5 text-right text-[var(--color-ink)]">R {m.revenue.toLocaleString()}</td>
                <td className="py-2.5 text-right font-medium text-green-600">R {m.commission.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Sales by Product</h2>
        <div className="space-y-3">
          {byProduct.map((p) => (
            <div key={p.product}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-[var(--color-ink)] font-medium">{p.product}</span>
                <span className="text-[var(--color-muted)]">{p.units} units &middot; R {p.revenue.toLocaleString()} ({p.pct}%)</span>
              </div>
              <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${p.pct * 4}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
