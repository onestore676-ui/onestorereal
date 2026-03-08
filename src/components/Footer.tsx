import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--color-footer-bg)] text-[var(--color-footer-text)] py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
        >
          OneStore
        </Link>
        <div className="flex items-center gap-6">
          <span className="text-sm opacity-80">
            curated design objects
          </span>
          <Link
            href="/vendor-ds"
            className="text-sm opacity-60 hover:opacity-100 transition-opacity"
          >
            Vendor DS
          </Link>
          <Link
            href="/admin"
            className="text-sm opacity-60 hover:opacity-100 transition-opacity"
          >
            Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
