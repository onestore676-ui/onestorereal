import Link from "next/link";

const stats = [
  { label: "Avg Rating", value: "4.4" },
  { label: "Total Reviews", value: "487" },
  { label: "5-Star", value: "68%" },
  { label: "Response Rate", value: "92%" },
];

const ratingBreakdown = [
  { stars: 5, count: 331, pct: 68 },
  { stars: 4, count: 87, pct: 18 },
  { stars: 3, count: 39, pct: 8 },
  { stars: 2, count: 19, pct: 4 },
  { stars: 1, count: 11, pct: 2 },
];

const byProduct = [
  { product: "Classic Oxford Shirt", rating: 4.5, reviews: 142 },
  { product: "Canvas Sneakers", rating: 4.3, reviews: 108 },
  { product: "Chino Trousers", rating: 4.2, reviews: 86 },
  { product: "Wool Overcoat", rating: 4.7, reviews: 42 },
  { product: "Cotton Hoodie", rating: 4.4, reviews: 38 },
  { product: "Denim Jacket", rating: 4.1, reviews: 32 },
  { product: "Merino Polo", rating: 4.6, reviews: 24 },
  { product: "Linen Shorts", rating: 4.3, reviews: 15 },
];

const recentReviews = [
  { customer: "James K.", product: "Classic Oxford Shirt", rating: 5, comment: "Perfect fit, great quality cotton. Will buy again.", date: "Feb 27" },
  { customer: "Naledi S.", product: "Canvas Sneakers", rating: 4, comment: "Comfortable and look great. Took a day to break in.", date: "Feb 25" },
  { customer: "Tom B.", product: "Wool Overcoat", rating: 5, comment: "Outstanding quality. Keeps me warm without being bulky.", date: "Feb 24" },
  { customer: "Aisha N.", product: "Chino Trousers", rating: 3, comment: "Nice material but runs slightly large. Size down.", date: "Feb 23" },
  { customer: "Ryan L.", product: "Cotton Hoodie", rating: 5, comment: "Super soft, great everyday hoodie.", date: "Feb 22" },
  { customer: "Chloe M.", product: "Chino Trousers", rating: 2, comment: "Size was way off. Had to return.", date: "Feb 21" },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="text-sm tracking-wider">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < count ? "text-yellow-500" : "text-[var(--color-border)]"}>&#9733;</span>
      ))}
    </span>
  );
}

export default function VendorReviewsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Reviews</h1>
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
        {/* Rating breakdown */}
        <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Rating Breakdown</h2>
          <div className="space-y-2">
            {ratingBreakdown.map((r) => (
              <div key={r.stars} className="flex items-center gap-3">
                <span className="text-sm text-[var(--color-muted)] w-12">{r.stars} star</span>
                <div className="flex-1 h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${r.pct}%` }} />
                </div>
                <span className="text-xs text-[var(--color-muted)] w-16 text-right">{r.count} ({r.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* By product */}
        <div className="lg:col-span-2 border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
          <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">By Product</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left pb-2 font-medium">Product</th>
                <th className="text-center pb-2 font-medium">Rating</th>
                <th className="text-right pb-2 font-medium">Reviews</th>
              </tr>
            </thead>
            <tbody>
              {byProduct.map((p) => (
                <tr key={p.product} className="border-t border-[var(--color-border)]">
                  <td className="py-2.5 text-[var(--color-ink)] font-medium">{p.product}</td>
                  <td className="py-2.5 text-center">
                    <Stars count={Math.round(p.rating)} />
                    <span className="text-xs text-[var(--color-muted)] ml-1">{p.rating}</span>
                  </td>
                  <td className="py-2.5 text-right text-[var(--color-muted)]">{p.reviews}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent reviews */}
      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-4">Recent Reviews</h2>
        <div className="space-y-4">
          {recentReviews.map((r, i) => (
            <div key={i} className="border-b border-[var(--color-border)] pb-4 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--color-ink)]">{r.customer}</span>
                  <Stars count={r.rating} />
                </div>
                <span className="text-xs text-[var(--color-muted)]">{r.date}</span>
              </div>
              <p className="text-xs text-[var(--color-muted)] mb-1">{r.product}</p>
              <p className="text-sm text-[var(--color-ink)]">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
