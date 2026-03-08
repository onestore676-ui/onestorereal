import Link from "next/link";

const stats = [
  { label: "Total Returns", value: "312", sub: "8.1% return rate" },
  { label: "Refunds Issued", value: "R 89,440", sub: "7.2% of revenue" },
  { label: "Exchanges", value: "87", sub: "27.9% of returns" },
  { label: "Pending Returns", value: "41", sub: "awaiting inspection" },
];

const byReason = [
  { reason: "Wrong size", count: 124, pct: 39.7 },
  { reason: "Not as described", count: 68, pct: 21.8 },
  { reason: "Changed mind", count: 52, pct: 16.7 },
  { reason: "Defective/damaged", count: 38, pct: 12.2 },
  { reason: "Late delivery", count: 18, pct: 5.8 },
  { reason: "Other", count: 12, pct: 3.8 },
];

const byCategory = [
  { category: "Women", returns: 134, rate: "9.2%", topReason: "Wrong size" },
  { category: "Men", returns: 86, rate: "7.4%", topReason: "Not as described" },
  { category: "Kids", returns: 62, rate: "8.8%", topReason: "Wrong size" },
  { category: "Beauty", returns: 30, rate: "4.2%", topReason: "Changed mind" },
];

const monthlyReturns = [
  { month: "Sep", returns: 22, rate: 6.8 },
  { month: "Oct", returns: 28, rate: 7.2 },
  { month: "Nov", returns: 38, rate: 7.8 },
  { month: "Dec", returns: 72, rate: 9.4 },
  { month: "Jan", returns: 56, rate: 8.6 },
  { month: "Feb", returns: 48, rate: 8.1 },
];

const recentReturns = [
  { id: "RET-412", order: "ORD-4817", customer: "Lisa R.", items: "Silk Midi Dress (M)", reason: "Wrong size", amount: "R 195.00", status: "Refunded", date: "Feb 25" },
  { id: "RET-411", order: "ORD-4801", customer: "Ben H.", items: "Linen Blazer (L)", reason: "Not as described", amount: "R 189.00", status: "Exchanged", date: "Feb 24" },
  { id: "RET-410", order: "ORD-4796", customer: "Amy K.", items: "Canvas Sneakers (9)", reason: "Defective", amount: "R 89.00", status: "Refunded", date: "Feb 24" },
  { id: "RET-409", order: "ORD-4788", customer: "Zain M.", items: "Chino Trousers (32)", reason: "Changed mind", amount: "R 95.00", status: "Pending", date: "Feb 23" },
  { id: "RET-408", order: "ORD-4780", customer: "Emma D.", items: "Cashmere Sweater (S)", reason: "Wrong size", amount: "R 165.00", status: "Inspecting", date: "Feb 22" },
];

const retColors: Record<string, string> = {
  Refunded: "bg-green-100 text-green-700",
  Exchanged: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Inspecting: "bg-purple-100 text-purple-700",
};

export default function ReturnsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Returns &amp; Refunds</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
            <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">{s.label}</p>
            <p className="text-xl font-bold text-[var(--color-ink)]">{s.value}</p>
            <p className="text-[11px] text-[var(--color-muted)]">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* By reason */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Return Reasons</h2>
          <div className="space-y-3">
            {byReason.map((r) => (
              <div key={r.reason}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)] font-medium">{r.reason}</span>
                  <span className="text-[var(--color-muted)]">{r.count} ({r.pct}%)</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By category + monthly trend */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Category</h2>
          <table className="w-full text-sm mb-6">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Category</th>
                <th className="text-right pb-2 font-medium">Returns</th>
                <th className="text-right pb-2 font-medium">Rate</th>
                <th className="text-left pb-2 pl-4 font-medium">Top Reason</th>
              </tr>
            </thead>
            <tbody>
              {byCategory.map((c) => (
                <tr key={c.category} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)] font-medium">{c.category}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{c.returns}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{c.rate}</td>
                  <td className="py-2.5 pl-4 text-[var(--color-muted)]">{c.topReason}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Monthly Trend</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Month</th>
                <th className="text-right pb-2 font-medium">Returns</th>
                <th className="text-right pb-2 font-medium">Rate</th>
              </tr>
            </thead>
            <tbody>
              {monthlyReturns.map((m) => (
                <tr key={m.month} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)]">{m.month}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{m.returns}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{m.rate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent returns */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Recent Returns</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">ID</th>
                <th className="text-left pb-2 font-medium">Customer</th>
                <th className="text-left pb-2 font-medium">Item</th>
                <th className="text-left pb-2 font-medium">Reason</th>
                <th className="text-right pb-2 font-medium">Amount</th>
                <th className="text-center pb-2 font-medium">Status</th>
                <th className="text-right pb-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentReturns.map((r) => (
                <tr key={r.id} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 font-medium text-[var(--color-ink)]">{r.id}</td>
                  <td className="py-2.5 text-[var(--color-muted)]">{r.customer}</td>
                  <td className="py-2.5 text-[var(--color-ink)]">{r.items}</td>
                  <td className="py-2.5 text-[var(--color-muted)]">{r.reason}</td>
                  <td className="py-2.5 text-right text-[var(--color-ink)]">{r.amount}</td>
                  <td className="py-2.5 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${retColors[r.status] || ""}`}>{r.status}</span>
                  </td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
