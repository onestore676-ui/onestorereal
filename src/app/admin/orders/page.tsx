import Link from "next/link";

const stats = [
  { label: "Total Orders", value: "3,842" },
  { label: "Avg Order Value", value: "R 324.80" },
  { label: "Fulfilled", value: "3,489 (90.8%)" },
  { label: "Pending", value: "125 (3.3%)" },
];

const orders = [
  { id: "ORD-4821", customer: "Sarah M.", email: "sarah.m@email.com", items: 3, total: "R 524.00", status: "Delivered", date: "Feb 27, 2026", method: "Standard" },
  { id: "ORD-4820", customer: "James K.", email: "james.k@email.com", items: 1, total: "R 189.00", status: "Shipped", date: "Feb 27, 2026", method: "Express" },
  { id: "ORD-4819", customer: "Priya D.", email: "priya.d@email.com", items: 5, total: "R 1,240.00", status: "Processing", date: "Feb 26, 2026", method: "Standard" },
  { id: "ORD-4818", customer: "Mike T.", email: "mike.t@email.com", items: 1, total: "R 95.00", status: "Delivered", date: "Feb 26, 2026", method: "Collect" },
  { id: "ORD-4817", customer: "Lisa R.", email: "lisa.r@email.com", items: 2, total: "R 367.00", status: "Returned", date: "Feb 25, 2026", method: "Standard" },
  { id: "ORD-4816", customer: "David W.", email: "david.w@email.com", items: 4, total: "R 892.00", status: "Delivered", date: "Feb 25, 2026", method: "Express" },
  { id: "ORD-4815", customer: "Naledi S.", email: "naledi.s@email.com", items: 2, total: "R 210.00", status: "Shipped", date: "Feb 24, 2026", method: "Standard" },
  { id: "ORD-4814", customer: "Tom B.", email: "tom.b@email.com", items: 1, total: "R 389.00", status: "Delivered", date: "Feb 24, 2026", method: "Express" },
  { id: "ORD-4813", customer: "Fatima A.", email: "fatima.a@email.com", items: 3, total: "R 445.00", status: "Processing", date: "Feb 23, 2026", method: "Standard" },
  { id: "ORD-4812", customer: "Chris P.", email: "chris.p@email.com", items: 6, total: "R 1,680.00", status: "Delivered", date: "Feb 23, 2026", method: "Standard" },
];

const statusColors: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Returned: "bg-red-100 text-red-700",
  Cancelled: "bg-gray-100 text-gray-600",
};

export default function OrdersPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Orders</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
            <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">{s.label}</p>
            <p className="text-xl font-bold text-[var(--color-ink)]">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="border border-[var(--color-border)] rounded-lg bg-[var(--color-cream)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider bg-[var(--color-border)]/30">
                <th className="text-left px-4 py-3 font-medium">Order</th>
                <th className="text-left px-4 py-3 font-medium">Customer</th>
                <th className="text-right px-4 py-3 font-medium">Items</th>
                <th className="text-right px-4 py-3 font-medium">Total</th>
                <th className="text-center px-4 py-3 font-medium">Status</th>
                <th className="text-left px-4 py-3 font-medium">Method</th>
                <th className="text-right px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-[var(--color-border)] hover:bg-[var(--color-border)]/10">
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">{o.id}</td>
                  <td className="px-4 py-3">
                    <p className="text-[var(--color-ink)]">{o.customer}</p>
                    <p className="text-[11px] text-[var(--color-muted)]">{o.email}</p>
                  </td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{o.items}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">{o.total}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[o.status] || ""}`}>{o.status}</span>
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{o.method}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
