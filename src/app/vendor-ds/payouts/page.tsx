import Link from "next/link";

const stats = [
  { label: "Total Earned", value: "R 191,080" },
  { label: "Commission Rate", value: "85%" },
  { label: "Platform Fee", value: "R 33,720" },
  { label: "Next Payout", value: "R 34,200" },
];

const payouts = [
  { id: "PAY-024", period: "Feb 1-28, 2026", revenue: "R 41,200", fee: "R 6,180", payout: "R 35,020", status: "Scheduled", date: "Mar 1" },
  { id: "PAY-023", period: "Jan 1-31, 2026", revenue: "R 36,400", fee: "R 5,460", payout: "R 30,940", status: "Paid", date: "Feb 1" },
  { id: "PAY-022", period: "Dec 1-31, 2025", revenue: "R 52,800", fee: "R 7,920", payout: "R 44,880", status: "Paid", date: "Jan 1" },
  { id: "PAY-021", period: "Nov 1-30, 2025", revenue: "R 38,200", fee: "R 5,730", payout: "R 32,470", status: "Paid", date: "Dec 1" },
  { id: "PAY-020", period: "Oct 1-31, 2025", revenue: "R 32,600", fee: "R 4,890", payout: "R 27,710", status: "Paid", date: "Nov 1" },
  { id: "PAY-019", period: "Sep 1-30, 2025", revenue: "R 28,400", fee: "R 4,260", payout: "R 24,140", status: "Paid", date: "Oct 1" },
];

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Scheduled: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
};

export default function VendorPayoutsPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/vendor-ds" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors">&larr; Dashboard</Link>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mt-2">Payouts</h1>
        <p className="text-sm text-[var(--color-muted)]">Your earnings and payout history</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-[var(--color-border)] rounded-lg p-5 bg-[var(--color-cream)]">
            <p className="text-xs text-[var(--color-muted)] uppercase tracking-wider mb-1">{s.label}</p>
            <p className="text-xl font-bold text-[var(--color-ink)]">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="border border-[var(--color-border)] rounded-lg p-6 bg-[var(--color-cream)] mb-8">
        <h2 className="text-sm font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-2">How Payouts Work</h2>
        <p className="text-sm text-[var(--color-muted)]">
          You earn 85% of each sale. Payouts are processed on the 1st of each month for the previous month&apos;s sales, minus any refunds. Funds are deposited directly to your linked bank account.
        </p>
      </div>

      <div className="border border-[var(--color-border)] rounded-lg bg-[var(--color-cream)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--color-muted)] text-xs uppercase tracking-wider bg-[var(--color-border)]/30">
                <th className="text-left px-4 py-3 font-medium">Payout</th>
                <th className="text-left px-4 py-3 font-medium">Period</th>
                <th className="text-right px-4 py-3 font-medium">Revenue</th>
                <th className="text-right px-4 py-3 font-medium">Platform Fee</th>
                <th className="text-right px-4 py-3 font-medium">Your Payout</th>
                <th className="text-center px-4 py-3 font-medium">Status</th>
                <th className="text-right px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id} className="border-t border-[var(--color-border)] hover:bg-[var(--color-border)]/10">
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">{p.id}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{p.period}</td>
                  <td className="px-4 py-3 text-right text-[var(--color-ink)]">{p.revenue}</td>
                  <td className="px-4 py-3 text-right text-red-500">{p.fee}</td>
                  <td className="px-4 py-3 text-right font-medium text-green-600">{p.payout}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[p.status] || ""}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right text-[var(--color-muted)]">{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
