import Link from "next/link";

const products = [
  { name: "Classic Oxford Shirt", category: "Men", price: 89, stock: 48, units: 354, revenue: 31506, status: "Active" },
  { name: "Canvas Sneakers", category: "Men", price: 89, stock: 22, units: 268, revenue: 23852, status: "Active" },
  { name: "Chino Trousers", category: "Men", price: 95, stock: 36, units: 246, revenue: 23370, status: "Active" },
  { name: "Wool Overcoat", category: "Men", price: 320, stock: 14, units: 84, revenue: 26880, status: "Active" },
  { name: "Linen Shorts", category: "Men", price: 65, stock: 0, units: 186, revenue: 12090, status: "Out of Stock" },
  { name: "Merino Polo", category: "Men", price: 78, stock: 42, units: 124, revenue: 9672, status: "Active" },
  { name: "Denim Jacket", category: "Men", price: 145, stock: 8, units: 98, revenue: 14210, status: "Low Stock" },
  { name: "Cotton Hoodie", category: "Men", price: 95, stock: 56, units: 142, revenue: 13490, status: "Active" },
];

const stats = [
  { label: "Total Products", value: products.length.toString() },
  { label: "Active", value: products.filter((p) => p.status === "Active").length.toString() },
  { label: "Total Units Sold", value: products.reduce((s, p) => s + p.units, 0).toLocaleString() },
  { label: "Total Revenue", value: `R ${products.reduce((s, p) => s + p.revenue, 0).toLocaleString()}` },
];

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  "Low Stock": "bg-yellow-100 text-yellow-700",
  "Out of Stock": "bg-red-100 text-red-700",
};

export default function VendorProductsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Products</h1>
        <p className="text-sm text-[var(--color-muted)]">Manage your product catalog</p>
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
                <th className="text-left px-4 py-3 font-medium">Product</th>
                <th className="text-left px-4 py-3 font-medium">Category</th>
                <th className="text-right px-4 py-3 font-medium">Price</th>
                <th className="text-right px-4 py-3 font-medium">Stock</th>
                <th className="text-right px-4 py-3 font-medium">Units Sold</th>
                <th className="text-right px-4 py-3 font-medium">Revenue</th>
                <th className="text-center px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.name} className="border-t border-[var(--color-border)] hover:bg-[var(--color-border)]/10">
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">{p.name}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.category}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-ink)]">R {p.price}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{p.stock}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{p.units}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">R {p.revenue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[p.status] || ""}`}>{p.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
