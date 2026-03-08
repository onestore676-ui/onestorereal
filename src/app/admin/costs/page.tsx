import Link from "next/link";

const totalRevenue = 1248320;

const costCategories = [
  {
    label: "Cost of Goods Sold",
    value: 624160,
    pct: 50.0,
    items: [
      { name: "Product procurement", value: 486400 },
      { name: "Packaging", value: 87400 },
      { name: "Quality control", value: 50360 },
    ],
  },
  {
    label: "Shipping & Delivery",
    value: 187248,
    pct: 15.0,
    items: [
      { name: "Standard shipping", value: 112200 },
      { name: "Express shipping", value: 52400 },
      { name: "Returns shipping", value: 22648 },
    ],
  },
  {
    label: "Staff",
    value: 149798,
    pct: 12.0,
    items: [
      { name: "Salaries & wages", value: 112400 },
      { name: "Benefits", value: 24600 },
      { name: "Training", value: 12798 },
    ],
  },
  {
    label: "Marketing",
    value: 124832,
    pct: 10.0,
    items: [
      { name: "Paid ads (Google/Meta)", value: 68200 },
      { name: "Influencer partnerships", value: 32400 },
      { name: "Email marketing", value: 14200 },
      { name: "Content creation", value: 10032 },
    ],
  },
  {
    label: "Platform Fees",
    value: 62416,
    pct: 5.0,
    items: [
      { name: "Payment processing", value: 37200 },
      { name: "Hosting & infrastructure", value: 18400 },
      { name: "Software subscriptions", value: 6816 },
    ],
  },
  {
    label: "Other",
    value: 99866,
    pct: 8.0,
    items: [
      { name: "Office & facilities", value: 42000 },
      { name: "Insurance", value: 28400 },
      { name: "Legal & compliance", value: 18200 },
      { name: "Miscellaneous", value: 11266 },
    ],
  },
];

const totalCosts = costCategories.reduce((sum, c) => sum + c.value, 0);
const grossProfit = totalRevenue - totalCosts;

export default function CostsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Cost Breakdown</h1>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Total Revenue</p>
          <p className="text-xl font-bold text-[var(--color-ink)]">R {totalRevenue.toLocaleString()}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Total Costs</p>
          <p className="text-xl font-bold text-red-600">R {totalCosts.toLocaleString()}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Gross Profit</p>
          <p className="text-xl font-bold text-green-600">R {grossProfit.toLocaleString()}</p>
        </div>
        <div className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
          <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">Profit Margin</p>
          <p className="text-xl font-bold text-[var(--color-ink)]">{((grossProfit / totalRevenue) * 100).toFixed(1)}%</p>
        </div>
      </div>

      {/* Cost categories */}
      <div className="space-y-4">
        {costCategories.map((cat) => (
          <div key={cat.label} className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider">{cat.label}</h2>
              <div className="text-right">
                <span className="text-lg font-bold text-[var(--color-ink)]">R {cat.value.toLocaleString()}</span>
                <span className="text-sm text-[var(--color-muted)] ml-2">{cat.pct}% of revenue</span>
              </div>
            </div>
            <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden mb-4">
              <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: `${cat.pct * 2}%` }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {cat.items.map((item) => (
                <div key={item.name} className="bg-[var(--color-border)]/20 rounded-sm px-3 py-2">
                  <p className="text-xs text-[var(--color-muted)]">{item.name}</p>
                  <p className="text-sm font-bold text-[var(--color-ink)]">R {item.value.toLocaleString()}</p>
                  <p className="text-[11px] text-[var(--color-muted)]">{((item.value / cat.value) * 100).toFixed(0)}% of {cat.label.toLowerCase()}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
