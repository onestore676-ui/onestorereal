"use client";

import { useState } from "react";
import { ShopFilters } from "@/components/ShopFilters";

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

export function ShopPageClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row gap-10">
      {/* Mobile filter toggle */}
      <div className="lg:hidden flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          className="flex items-center gap-2 rounded border border-[var(--color-border)] bg-[var(--color-cream)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        >
          <FilterIcon />
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>
      </div>

      {/* Filter sidebar - collapsible on mobile, always visible on desktop */}
      <div
        className={`w-full shrink-0 lg:w-64 ${
          filtersOpen ? "block" : "hidden lg:block"
        }`}
      >
        <ShopFilters />
      </div>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
