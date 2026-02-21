import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-cream)] py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
        >
          OneStore
        </Link>
        <span className="text-sm text-[var(--color-cream)]/80">
          curated design objects
        </span>
      </div>
    </footer>
  );
}
