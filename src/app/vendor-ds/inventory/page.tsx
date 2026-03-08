import Link from "next/link";

const inventory = [
  { product: "Classic Oxford Shirt", sizes: [{ size: "S", stock: 12 }, { size: "M", stock: 3 }, { size: "L", stock: 18 }, { size: "XL", stock: 15 }] },
  { product: "Canvas Sneakers", sizes: [{ size: "7", stock: 4 }, { size: "8", stock: 6 }, { size: "9", stock: 2 }, { size: "10", stock: 1 }, { size: "11", stock: 5 }, { size: "12", stock: 4 }] },
  { product: "Chino Trousers", sizes: [{ size: "28", stock: 8 }, { size: "30", stock: 5 }, { size: "32", stock: 5 }, { size: "34", stock: 18 }] },
  { product: "Wool Overcoat", sizes: [{ size: "S", stock: 2 }, { size: "M", stock: 4 }, { size: "L", stock: 6 }, { size: "XL", stock: 2 }] },
  { product: "Linen Shorts", sizes: [{ size: "S", stock: 0 }, { size: "M", stock: 0 }, { size: "L", stock: 0 }, { size: "XL", stock: 0 }] },
  { product: "Merino Polo", sizes: [{ size: "S", stock: 10 }, { size: "M", stock: 12 }, { size: "L", stock: 14 }, { size: "XL", stock: 6 }] },
  { product: "Denim Jacket", sizes: [{ size: "S", stock: 0 }, { size: "M", stock: 2 }, { size: "L", stock: 4 }, { size: "XL", stock: 2 }] },
  { product: "Cotton Hoodie", sizes: [{ size: "S", stock: 14 }, { size: "M", stock: 16 }, { size: "L", stock: 12 }, { size: "XL", stock: 14 }] },
];

function stockColor(stock: number) {
  if (stock === 0) return "bg-red-100 text-red-700";
  if (stock <= 3) return "bg-yellow-100 text-yellow-700";
  return "bg-green-100 text-green-700";
}

const totalUnits = inventory.reduce((s, p) => s + p.sizes.reduce((ss, sz) => ss + sz.stock, 0), 0);
const lowStock = inventory.reduce((s, p) => s + p.sizes.filter((sz) => sz.stock > 0 && sz.stock <= 3).length, 0);
const outOfStock = inventory.reduce((s, p) => s + p.sizes.filter((sz) => sz.stock === 0).length, 0);

export default function VendorInventoryPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Inventory</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Total Units</p>
          <p className="text-xl font-bold text-[var(--color-ink)]">{totalUnits}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Products</p>
          <p className="text-xl font-bold text-[var(--color-ink)]">{inventory.length}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Low Stock SKUs</p>
          <p className="text-xl font-bold text-yellow-600">{lowStock}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Out of Stock SKUs</p>
          <p className="text-xl font-bold text-red-600">{outOfStock}</p>
        </div>
      </div>

      <div className="space-y-4">
        {inventory.map((p) => {
          const total = p.sizes.reduce((s, sz) => s + sz.stock, 0);
          return (
            <div key={p.product} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-[var(--color-ink)]">{p.product}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${total === 0 ? "bg-red-100 text-red-700" : total <= 10 ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                  {total} total
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((sz) => (
                  <div key={sz.size} className={`px-3 py-1.5 rounded-sm text-xs font-medium ${stockColor(sz.stock)}`}>
                    {sz.size}: {sz.stock}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
