"use client";

import { useWishlist } from "@/lib/wishlist-context";
import type { Product } from "@/types/database";

type Props = {
  product: Product;
  /** Compact: icon-only for cards. Full: icon + label for product page. */
  variant?: "compact" | "full";
  /** Optional: prevent event from bubbling (e.g. when inside a Link) */
  stopPropagation?: boolean;
};

function HeartOutlineIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function HeartFilledIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function AddToWishlistButton({ product, variant = "compact", stopPropagation }: Props) {
  const { toggleItem, isInWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const handleClick = (e: React.MouseEvent) => {
    if (stopPropagation) {
      e.preventDefault();
      e.stopPropagation();
    }
    toggleItem(product);
  };

  const baseClass =
    "flex items-center justify-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2";
  const compactClass =
    "w-10 h-10 bg-[var(--color-cream)]/90 text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:bg-[var(--color-cream)] border border-[var(--color-border)]";
  const fullClass =
    "w-10 h-10 shrink-0 bg-[var(--color-cream)] text-[var(--color-ink)] hover:text-[var(--color-accent)] border border-[var(--color-border)]";

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        className={`${baseClass} ${fullClass} ${inWishlist ? "text-[var(--color-accent)]" : ""}`}
      >
        {inWishlist ? <HeartFilledIcon /> : <HeartOutlineIcon />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      className={`${baseClass} ${compactClass}`}
    >
      {inWishlist ? (
        <span className="text-[var(--color-accent)]">
          <HeartFilledIcon />
        </span>
      ) : (
        <HeartOutlineIcon />
      )}
    </button>
  );
}
