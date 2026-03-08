import Link from "next/link";

const stats = [
  { label: "Orders Shipped", value: "3,614", sub: "94.1% of total orders" },
  { label: "Avg Delivery Time", value: "3.2 days", sub: "down from 4.1 last month" },
  { label: "In Transit", value: "284", sub: "est. arrival 1-2 days" },
  { label: "Delivery Issues", value: "23", sub: "0.6% failure rate" },
];

const byMethod = [
  { method: "Standard (3-5 days)", orders: 2486, pct: 68.8, avgDays: 3.8 },
  { method: "Express (1-2 days)", orders: 842, pct: 23.3, avgDays: 1.4 },
  { method: "Collect in Store", orders: 286, pct: 7.9, avgDays: 0 },
];

const byRegion = [
  { region: "Gauteng", orders: 1284, avgDays: 2.4, onTime: "96.2%" },
  { region: "Western Cape", orders: 892, avgDays: 3.1, onTime: "94.8%" },
  { region: "KwaZulu-Natal", orders: 624, avgDays: 3.6, onTime: "91.4%" },
  { region: "Eastern Cape", orders: 312, avgDays: 4.2, onTime: "88.6%" },
  { region: "Free State", orders: 198, avgDays: 4.0, onTime: "90.1%" },
  { region: "Other", orders: 304, avgDays: 4.8, onTime: "85.2%" },
];

const recentIssues = [
  { id: "DEL-1024", order: "ORD-4798", issue: "Incorrect address", status: "Resolved", date: "Feb 26" },
  { id: "DEL-1023", order: "ORD-4782", issue: "Package damaged", status: "Refunded", date: "Feb 25" },
  { id: "DEL-1022", order: "ORD-4771", issue: "Lost in transit", status: "Investigating", date: "Feb 24" },
  { id: "DEL-1021", order: "ORD-4764", issue: "Delivery delayed", status: "Resolved", date: "Feb 24" },
  { id: "DEL-1020", order: "ORD-4758", issue: "Wrong item delivered", status: "Reshipping", date: "Feb 23" },
];

const issueColors: Record<string, string> = {
  Resolved: "bg-green-100 text-green-700",
  Refunded: "bg-blue-100 text-blue-700",
  Investigating: "bg-yellow-100 text-yellow-700",
  Reshipping: "bg-purple-100 text-purple-700",
};

export default function DeliveryPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Delivery</h1>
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
        {/* By method */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Shipping Method</h2>
          <div className="space-y-4">
            {byMethod.map((m) => (
              <div key={m.method}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--color-ink)] font-medium">{m.method}</span>
                  <span className="text-[var(--color-muted)]">{m.orders.toLocaleString()} orders ({m.pct}%)</span>
                </div>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${m.pct}%` }} />
                </div>
                {m.avgDays > 0 && <p className="text-[11px] text-[var(--color-muted)] mt-0.5">Avg: {m.avgDays} days</p>}
              </div>
            ))}
          </div>
        </div>

        {/* By region */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Region</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Region</th>
                <th className="text-right pb-2 font-medium">Orders</th>
                <th className="text-right pb-2 font-medium">Avg Days</th>
                <th className="text-right pb-2 font-medium">On Time</th>
              </tr>
            </thead>
            <tbody>
              {byRegion.map((r) => (
                <tr key={r.region} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)] font-medium">{r.region}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{r.orders.toLocaleString()}</td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{r.avgDays}</td>
                  <td className="py-2.5 text-right font-medium text-[var(--color-ink)]">{r.onTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent issues */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Recent Delivery Issues</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
              <th className="text-left pb-2 font-medium">ID</th>
              <th className="text-left pb-2 font-medium">Order</th>
              <th className="text-left pb-2 font-medium">Issue</th>
              <th className="text-center pb-2 font-medium">Status</th>
              <th className="text-right pb-2 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentIssues.map((i) => (
              <tr key={i.id} className="border-t border-[var(--color-border)]">
                <td className="py-2.5 font-medium text-[var(--color-ink)]">{i.id}</td>
                <td className="py-2.5 text-[var(--color-muted)]">{i.order}</td>
                <td className="py-2.5 text-[var(--color-ink)]">{i.issue}</td>
                <td className="py-2.5 text-center">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${issueColors[i.status] || ""}`}>{i.status}</span>
                </td>
                <td className="py-2.5 text-right text-[var(--color-muted)]">{i.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
