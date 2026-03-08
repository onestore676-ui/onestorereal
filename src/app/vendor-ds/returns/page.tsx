import Link from "next/link";

const stats = [
  { label: "Total Returns", value: "44" },
  { label: "Return Rate", value: "6.2%" },
  { label: "Refunded", value: "R 12,840" },
  { label: "Pending", value: "6" },
];

const byReason = [
  { reason: "Wrong size", count: 24, pct: 54.5 },
  { reason: "Not as described", count: 8, pct: 18.2 },
  { reason: "Changed mind", count: 6, pct: 13.6 },
  { reason: "Defective", count: 4, pct: 9.1 },
  { reason: "Other", count: 2, pct: 4.5 },
];

const returns = [
  { id: "RET-089", order: "ORD-4796", customer: "Chloe M.", item: "Chino Trousers (32)", reason: "Wrong size", amount: "R 95.00", status: "Refunded", date: "Feb 21" },
  { id: "RET-088", order: "ORD-4784", customer: "Sam T.", item: "Classic Oxford Shirt (M)", reason: "Not as described", amount: "R 89.00", status: "Exchanged", date: "Feb 20" },
  { id: "RET-087", order: "ORD-4772", customer: "Kim P.", item: "Canvas Sneakers (9)", reason: "Defective", amount: "R 89.00", status: "Refunded", date: "Feb 18" },
  { id: "RET-086", order: "ORD-4768", customer: "Leo V.", item: "Denim Jacket (L)", reason: "Changed mind", amount: "R 145.00", status: "Pending", date: "Feb 17" },
  { id: "RET-085", order: "ORD-4760", customer: "Ava H.", item: "Classic Oxford Shirt (L)", reason: "Wrong size", amount: "R 89.00", status: "Pending", date: "Feb 16" },
];

const retColors: Record<string, string> = {
  Refunded: "bg-green-100 text-green-700",
  Exchanged: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

export default function VendorReturnsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Returns</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
            <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">{s.label}</p>
            <p className="text-xl font-bold text-[var(--color-ink)]">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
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

        <div className="lg:col-span-2 border border-[var(--color-border)] rounded-lg bg-[var(--color-cream)] overflow-hidden">
          <div className="px-6 pt-6 pb-2">
            <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider">Recent Returns</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                  <th className="text-left px-4 py-2 font-medium">ID</th>
                  <th className="text-left px-4 py-2 font-medium">Item</th>
                  <th className="text-left px-4 py-2 font-medium">Reason</th>
                  <th className="text-right px-4 py-2 font-medium">Amount</th>
                  <th className="text-center px-4 py-2 font-medium">Status</th>
                  <th className="text-right px-4 py-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {returns.map((r) => (
                  <tr key={r.id} className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-2.5 font-medium text-[var(--color-ink)]">{r.id}</td>
                    <td className="px-4 py-2.5 text-[var(--color-ink)]">{r.item}</td>
                    <td className="px-4 py-2.5 text-[var(--color-muted)]">{r.reason}</td>
                    <td className="px-4 py-2.5 text-right text-[var(--color-ink)]">{r.amount}</td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${retColors[r.status] || ""}`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right text-[var(--color-muted)]">{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
