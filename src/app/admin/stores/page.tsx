import Link from "next/link";

const stores = [
  { name: "COS", products: 4, orders: 842, revenue: 298400, returns: 86, returnRate: "10.2%", avgRating: 4.6, joined: "Jun 2024" },
  { name: "Everlane", products: 3, orders: 716, revenue: 224800, returns: 60, returnRate: "8.4%", avgRating: 4.4, joined: "Jun 2024" },
  { name: "Reformation", products: 1, orders: 584, revenue: 198600, returns: 32, returnRate: "5.5%", avgRating: 4.4, joined: "Jul 2024" },
  { name: "Suitsupply", products: 1, orders: 412, revenue: 186200, returns: 8, returnRate: "1.9%", avgRating: 4.7, joined: "Aug 2024" },
  { name: "Patagonia", products: 2, orders: 398, revenue: 142100, returns: 38, returnRate: "9.5%", avgRating: 4.4, joined: "Jun 2024" },
  { name: "Aesop", products: 1, orders: 184, revenue: 23000, returns: 6, returnRate: "3.3%", avgRating: 4.9, joined: "Sep 2024" },
  { name: "Mejuri", products: 1, orders: 198, revenue: 15444, returns: 8, returnRate: "4.0%", avgRating: 4.6, joined: "Oct 2024" },
  { name: "Zara", products: 1, orders: 142, revenue: 26838, returns: 16, returnRate: "11.3%", avgRating: 4.0, joined: "Jul 2024" },
  { name: "Uniqlo", products: 1, orders: 486, revenue: 20412, returns: 14, returnRate: "2.9%", avgRating: 4.1, joined: "Aug 2024" },
];

const stats = [
  { label: "Total Stores", value: stores.length.toString() },
  { label: "Total Store Revenue", value: `R ${stores.reduce((s, st) => s + st.revenue, 0).toLocaleString()}` },
  { label: "Avg Orders per Store", value: Math.round(stores.reduce((s, st) => s + st.orders, 0) / stores.length).toLocaleString() },
  { label: "Avg Store Rating", value: (stores.reduce((s, st) => s + st.avgRating, 0) / stores.length).toFixed(1) },
];

export default function StoresPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Stores</h1>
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
                <th className="text-left px-4 py-3 font-medium">Store</th>
                <th className="text-right px-4 py-3 font-medium">Products</th>
                <th className="text-right px-4 py-3 font-medium">Orders</th>
                <th className="text-right px-4 py-3 font-medium">Revenue</th>
                <th className="text-right px-4 py-3 font-medium">Returns</th>
                <th className="text-right px-4 py-3 font-medium">Return Rate</th>
                <th className="text-right px-4 py-3 font-medium">Rating</th>
                <th className="text-right px-4 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.name} className="border-t border-[var(--color-border)] hover:bg-[var(--color-border)]/10">
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">{s.name}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{s.products}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{s.orders.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">R {s.revenue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{s.returns}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{s.returnRate}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">{s.avgRating}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{s.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
