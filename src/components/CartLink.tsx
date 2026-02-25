"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export function CartLink() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors relative"
      aria-label={`Cart (${totalItems} items)`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--color-accent)] text-[var(--color-cream)] text-[10px] font-medium">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
