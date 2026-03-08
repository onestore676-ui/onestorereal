import Link from "next/link";

const kpis = [
  { label: "Revenue", value: "R 224,800", change: "+14.2%", up: true, href: "/vendor-ds/sales" },
  { label: "Orders", value: "716", change: "+9.8%", up: true, href: "/vendor-ds/orders" },
  { label: "Products Listed", value: "42", change: "+3", up: true, href: "/vendor-ds/products" },
  { label: "Return Rate", value: "6.2%", change: "-1.1%", up: true, href: "/vendor-ds/returns" },
];

const salesByMonth = [
  { month: "Sep", value: 28400 },
  { month: "Oct", value: 32600 },
  { month: "Nov", value: 38200 },
  { month: "Dec", value: 52800 },
  { month: "Jan", value: 36400 },
  { month: "Feb", value: 41200 },
];

const topProducts = [
  { name: "Classic Oxford Shirt", units: 354, revenue: "R 31,506" },
  { name: "Canvas Sneakers", units: 268, revenue: "R 23,852" },
  { name: "Chino Trousers", units: 246, revenue: "R 23,370" },
];

const recentOrders = [
  { id: "ORD-4820", customer: "James K.", total: "R 189.00", status: "Shipped", date: "Feb 27" },
  { id: "ORD-4816", customer: "David W.", total: "R 892.00", status: "Delivered", date: "Feb 25" },
  { id: "ORD-4815", customer: "Naledi S.", total: "R 210.00", status: "Shipped", date: "Feb 24" },
  { id: "ORD-4814", customer: "Tom B.", total: "R 389.00", status: "Delivered", date: "Feb 24" },
];

const inventoryAlerts = [
  { product: "Classic Oxford Shirt", size: "M", stock: 3 },
  { product: "Canvas Sneakers", size: "10", stock: 1 },
  { product: "Chino Trousers", size: "32", stock: 5 },
];

const statusColors: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Returned: "bg-red-100 text-red-700",
};

function SectionHeader({ label, href }: { label: string; href: string }) {
  return (
    <Link href={href} className="flex items-center justify-between mb-4 group">
      <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider">{label}</h2>
      <span className="text-xs text-[var(--color-muted)] group-hover:text-[var(--color-ink)] transition-colors">
        View details &rarr;
      </span>
    </Link>
  );
}

export default function VendorDSPage() {
  const salesMax = Math.max(...salesByMonth.map((d) => d.value));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
          Vendor Dashboard
        </h1>
        <p className="text-sm text-[var(--color-muted)]">Your store performance &middot; Last 6 months</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => (
          <Link key={kpi.label} href={kpi.href} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)] hover:border-[var(--color-accent)] transition-colors group">
            <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1 group-hover:text-[var(--color-ink)] transition-colors">{kpi.label}</p>
            <p className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">{kpi.value}</p>
            <p className={`text-xs mt-1 font-medium ${kpi.up ? "text-green-600" : "text-red-500"}`}>
              {kpi.change} vs prev period
            </p>
          </Link>
        ))}
      </div>

      {/* Sales chart + Top products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Monthly Sales" href="/vendor-ds/sales" />
          <div className="flex items-end gap-3 h-40">
            {salesByMonth.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full relative group" style={{ height: `${(d.value / salesMax) * 100}%` }}>
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    R {(d.value / 1000).toFixed(0)}k
                  </div>
                  <div className="w-full h-full bg-[var(--color-accent)] rounded-t-sm" />
                </div>
                <span className="text-[11px] text-[var(--color-muted)]">{d.month}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Top Products" href="/vendor-ds/products" />
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-[var(--color-muted)] w-5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--color-ink)] font-medium truncate">{p.name}</p>
                  <p className="text-[11px] text-[var(--color-muted)]">{p.units} units &middot; {p.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders + Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Recent Orders" href="/vendor-ds/orders" />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Order</th>
                <th className="text-right pb-2 font-medium">Total</th>
                <th className="text-center pb-2 font-medium">Status</th>
                <th className="text-right pb-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5">
                    <p className="font-medium text-[var(--color-ink)]">{o.id}</p>
                    <p className="text-[11px] text-[var(--color-muted)]">{o.customer}</p>
                  </td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{o.total}</td>
                  <td className="py-2.5 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[o.status] || ""}`}>{o.status}</span>
                  </td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Inventory Alerts" href="/vendor-ds/inventory" />
          <div className="space-y-3 mb-6">
            {inventoryAlerts.map((a) => (
              <div key={`${a.product}-${a.size}`} className="flex items-center justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                <div>
                  <p className="text-sm text-[var(--color-ink)] font-medium">{a.product}</p>
                  <p className="text-[11px] text-[var(--color-muted)]">Size {a.size}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${a.stock <= 2 ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {a.stock} left
                </span>
              </div>
            ))}
          </div>

          <SectionHeader label="Reviews" href="/vendor-ds/reviews" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[var(--color-muted)]">Avg Rating</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">4.4</p>
              <p className="text-[11px] text-[var(--color-muted)]">across 716 orders</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">5-Star Reviews</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">68%</p>
              <p className="text-[11px] text-[var(--color-muted)]">487 reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Returns + Payouts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Returns" href="/vendor-ds/returns" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[var(--color-muted)]">Total Returns</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">44</p>
              <p className="text-[11px] text-[var(--color-muted)]">6.2% return rate</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Pending</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">6</p>
              <p className="text-[11px] text-[var(--color-muted)]">awaiting action</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Top Reason</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">Size</p>
              <p className="text-[11px] text-[var(--color-muted)]">54.5% of returns</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Refunded</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">R 12,840</p>
              <p className="text-[11px] text-[var(--color-muted)]">5.7% of revenue</p>
            </div>
          </div>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Payouts" href="/vendor-ds/payouts" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[var(--color-muted)]">Total Earned</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">R 191,080</p>
              <p className="text-[11px] text-[var(--color-muted)]">85% commission rate</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Next Payout</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">R 34,200</p>
              <p className="text-[11px] text-[var(--color-muted)]">Mar 1, 2026</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Last Payout</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">R 30,800</p>
              <p className="text-[11px] text-[var(--color-muted)]">Feb 1, 2026</p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-muted)]">Platform Fee</p>
              <p className="text-xl font-bold text-[var(--color-ink)]">R 33,720</p>
              <p className="text-[11px] text-[var(--color-muted)]">15% of revenue</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
