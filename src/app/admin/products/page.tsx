import Link from "next/link";

const products = [
  { name: "Cashmere Sweater", store: "COS", category: "Women", price: 165, units: 412, revenue: 67980, returns: 38, rating: 4.6 },
  { name: "Silk Midi Dress", store: "Reformation", category: "Women", price: 195, units: 286, revenue: 55770, returns: 32, rating: 4.4 },
  { name: "Leather Ankle Boots", store: "COS", category: "Women", price: 245, units: 198, revenue: 48510, returns: 12, rating: 4.8 },
  { name: "Wool Suit Jacket", store: "Suitsupply", category: "Men", price: 389, units: 124, revenue: 48236, returns: 8, rating: 4.7 },
  { name: "Classic Oxford Shirt", store: "Everlane", category: "Men", price: 89, units: 354, revenue: 31506, returns: 22, rating: 4.5 },
  { name: "Canvas Sneakers", store: "Everlane", category: "Men", price: 89, units: 268, revenue: 23852, returns: 18, rating: 4.3 },
  { name: "Eau de Parfum", store: "Aesop", category: "Beauty", price: 125, units: 184, revenue: 23000, returns: 6, rating: 4.9 },
  { name: "Kids Hoodie", store: "Patagonia", category: "Kids", price: 45, units: 342, revenue: 15390, returns: 28, rating: 4.4 },
  { name: "Chino Trousers", store: "Everlane", category: "Men", price: 95, units: 246, revenue: 23370, returns: 20, rating: 4.2 },
  { name: "Essential Tee", store: "Uniqlo", category: "Clothing", price: 42, units: 486, revenue: 20412, returns: 14, rating: 4.1 },
  { name: "Silk Scarf", store: "COS", category: "Women", price: 95, units: 164, revenue: 15580, returns: 4, rating: 4.7 },
  { name: "Silver Pendant Necklace", store: "Mejuri", category: "Women", price: 78, units: 198, revenue: 15444, returns: 8, rating: 4.6 },
  { name: "Linen Blazer", store: "Zara", category: "Clothing", price: 189, units: 142, revenue: 26838, returns: 16, rating: 4.0 },
  { name: "Striped Kids Tee", store: "Patagonia", category: "Kids", price: 28, units: 324, revenue: 9072, returns: 10, rating: 4.3 },
];

const stats = [
  { label: "Total Products", value: products.length.toString() },
  { label: "Total Units Sold", value: products.reduce((s, p) => s + p.units, 0).toLocaleString() },
  { label: "Total Product Revenue", value: `R ${products.reduce((s, p) => s + p.revenue, 0).toLocaleString()}` },
  { label: "Avg Return Rate", value: `${((products.reduce((s, p) => s + p.returns, 0) / products.reduce((s, p) => s + p.units, 0)) * 100).toFixed(1)}%` },
];

export default function ProductsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Products</h1>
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
                <th className="text-left px-4 py-3 font-medium">Store</th>
                <th className="text-left px-4 py-3 font-medium">Category</th>
                <th className="text-right px-4 py-3 font-medium">Price</th>
                <th className="text-right px-4 py-3 font-medium">Units</th>
                <th className="text-right px-4 py-3 font-medium">Revenue</th>
                <th className="text-right px-4 py-3 font-medium">Returns</th>
                <th className="text-right px-4 py-3 font-medium">Rating</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.name} className="border-t border-[var(--color-border)] hover:bg-[var(--color-border)]/10">
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">{p.name}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.store}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.category}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-ink)]">R {p.price}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{p.units}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">R {p.revenue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{p.returns}</td>
                  <td className="px-4 py-3 text-right font-medium text-[var(--color-ink)]">{p.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
