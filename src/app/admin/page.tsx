import Link from "next/link";

const kpis = [
  { label: "Total Revenue", value: "R 1,248,320", change: "+12.4%", up: true, href: "/admin/revenue" },
  { label: "Total Orders", value: "3,842", change: "+8.1%", up: true, href: "/admin/orders" },
  { label: "Avg Order Value", value: "R 324.80", change: "+3.7%", up: true, href: "/admin/orders" },
  { label: "Conversion Rate", value: "3.2%", change: "-0.4%", up: false, href: "/admin/conversions" },
];

const sections = [
  { label: "Monthly Sales", href: "/admin/sales" },
  { label: "Revenue by Category", href: "/admin/revenue" },
  { label: "Delivery", href: "/admin/delivery" },
  { label: "Returns & Refunds", href: "/admin/returns" },
  { label: "Cost Breakdown", href: "/admin/costs" },
  { label: "Top Products", href: "/admin/products" },
  { label: "Top Stores", href: "/admin/stores" },
  { label: "Recent Orders", href: "/admin/orders" },
];

const salesByMonth = [
  { month: "Sep", value: 82000 },
  { month: "Oct", value: 96000 },
  { month: "Nov", value: 124000 },
  { month: "Dec", value: 189000 },
  { month: "Jan", value: 142000 },
  { month: "Feb", value: 158000 },
];

const revenueBreakdown = [
  { label: "Women", value: 485200, pct: 38.9 },
  { label: "Men", value: 362400, pct: 29.0 },
  { label: "Kids", value: 198600, pct: 15.9 },
  { label: "Beauty", value: 202120, pct: 16.2 },
];

const costBreakdown = [
  { label: "Cost of Goods", value: "R 624,160", pct: 50.0 },
  { label: "Shipping & Delivery", value: "R 187,248", pct: 15.0 },
  { label: "Marketing", value: "R 124,832", pct: 10.0 },
  { label: "Platform Fees", value: "R 62,416", pct: 5.0 },
  { label: "Staff", value: "R 149,798", pct: 12.0 },
  { label: "Other", value: "R 99,866", pct: 8.0 },
];

const deliveryMetrics = [
  { label: "Orders Shipped", value: "3,614", sub: "94.1% of total" },
  { label: "Avg Delivery Time", value: "3.2 days", sub: "down from 4.1" },
  { label: "In Transit", value: "284", sub: "est. arrival 1-2 days" },
  { label: "Delivery Issues", value: "23", sub: "0.6% failure rate" },
];

const returnMetrics = [
  { label: "Total Returns", value: "312", sub: "8.1% return rate" },
  { label: "Refunds Issued", value: "R 89,440", sub: "7.2% of revenue" },
  { label: "Exchanges", value: "87", sub: "27.9% of returns" },
  { label: "Pending Returns", value: "41", sub: "awaiting inspection" },
];

const topProducts = [
  { name: "Cashmere Sweater", units: 412, revenue: "R 67,980" },
  { name: "Silk Midi Dress", units: 286, revenue: "R 55,770" },
  { name: "Classic Oxford Shirt", units: 354, revenue: "R 31,506" },
  { name: "Leather Ankle Boots", units: 198, revenue: "R 48,510" },
  { name: "Wool Suit Jacket", units: 124, revenue: "R 48,236" },
];

const topStores = [
  { name: "COS", orders: 842, revenue: "R 298,400" },
  { name: "Everlane", orders: 716, revenue: "R 224,800" },
  { name: "Reformation", orders: 584, revenue: "R 198,600" },
  { name: "Suitsupply", orders: 412, revenue: "R 186,200" },
  { name: "Patagonia", orders: 398, revenue: "R 142,100" },
];

const recentOrders = [
  { id: "ORD-4821", customer: "Sarah M.", total: "R 524.00", status: "Delivered", date: "Feb 27" },
  { id: "ORD-4820", customer: "James K.", total: "R 189.00", status: "Shipped", date: "Feb 27" },
  { id: "ORD-4819", customer: "Priya D.", total: "R 1,240.00", status: "Processing", date: "Feb 26" },
  { id: "ORD-4818", customer: "Mike T.", total: "R 95.00", status: "Delivered", date: "Feb 26" },
  { id: "ORD-4817", customer: "Lisa R.", total: "R 367.00", status: "Returned", date: "Feb 25" },
];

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

function BarChart({ data, maxValue }: { data: typeof salesByMonth; maxValue: number }) {
  return (
    <div className="flex items-end gap-3 h-40">
      {data.map((d) => (
        <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full bg-[var(--color-accent)]/20 rounded-t-sm relative group"
            style={{ height: `${(d.value / maxValue) * 100}%` }}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              R {(d.value / 1000).toFixed(0)}k
            </div>
            <div
              className="absolute bottom-0 w-full bg-[var(--color-accent)] rounded-t-sm transition-all"
              style={{ height: "100%" }}
            />
          </div>
          <span className="text-[11px] text-[var(--color-muted)]">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Delivered: "bg-green-100 text-green-700",
    Shipped: "bg-blue-100 text-blue-700",
    Processing: "bg-yellow-100 text-yellow-700",
    Returned: "bg-red-100 text-red-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

export default function AdminPage() {
  const salesMax = Math.max(...salesByMonth.map((d) => d.value));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-sm text-[var(--color-muted)]">Last 6 months &middot; Updated just now</p>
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

      {/* Sales chart + Revenue breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Monthly Sales" href="/admin/sales" />
          <BarChart data={salesByMonth} maxValue={salesMax} />
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Revenue by Category" href="/admin/revenue" />
          <div className="space-y-3">
            {revenueBreakdown.map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)]">{r.label}</span>
                  <span className="text-[var(--color-muted)]">R {(r.value / 1000).toFixed(0)}k ({r.pct}%)</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delivery + Returns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Delivery" href="/admin/delivery" />
          <div className="grid grid-cols-2 gap-4">
            {deliveryMetrics.map((m) => (
              <div key={m.label}>
                <p className="text-xs text-[var(--color-muted)]">{m.label}</p>
                <p className="text-xl font-bold text-[var(--color-ink)]">{m.value}</p>
                <p className="text-[11px] text-[var(--color-muted)]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Returns & Refunds" href="/admin/returns" />
          <div className="grid grid-cols-2 gap-4">
            {returnMetrics.map((m) => (
              <div key={m.label}>
                <p className="text-xs text-[var(--color-muted)]">{m.label}</p>
                <p className="text-xl font-bold text-[var(--color-ink)]">{m.value}</p>
                <p className="text-[11px] text-[var(--color-muted)]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Costs */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <SectionHeader label="Cost Breakdown" href="/admin/costs" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {costBreakdown.map((c) => (
            <div key={c.label}>
              <p className="text-xs text-[var(--color-muted)]">{c.label}</p>
              <p className="text-lg font-bold text-[var(--color-ink)]">{c.value}</p>
              <p className="text-[11px] text-[var(--color-muted)]">{c.pct}% of revenue</p>
            </div>
          ))}
        </div>
      </div>

      {/* Top products + Top stores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Top Products" href="/admin/products" />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Product</th>
                <th className="text-right pb-2 font-medium">Units</th>
                <th className="text-right pb-2 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p) => (
                <tr key={p.name} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)]">{p.name}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{p.units}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{p.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <SectionHeader label="Top Stores" href="/admin/stores" />
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Store</th>
                <th className="text-right pb-2 font-medium">Orders</th>
                <th className="text-right pb-2 font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topStores.map((s) => (
                <tr key={s.name} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)]">{s.name}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{s.orders}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{s.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent orders */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
        <SectionHeader label="Recent Orders" href="/admin/orders" />
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
              <th className="text-left pb-2 font-medium">Order</th>
              <th className="text-left pb-2 font-medium">Customer</th>
              <th className="text-right pb-2 font-medium">Total</th>
              <th className="text-center pb-2 font-medium">Status</th>
              <th className="text-right pb-2 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((o) => (
              <tr key={o.id} className="border-t border-[var(--color-border)]">
                <td className="py-2.5 font-medium text-[var(--color-ink)]">{o.id}</td>
                <td className="py-2.5 text-[var(--color-muted)]">{o.customer}</td>
                <td className="py-2.5 text-right text-[var(--color-ink)]">{o.total}</td>
                <td className="py-2.5 text-center"><StatusBadge status={o.status} /></td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
