"use client";

import { useCart } from "@/lib/cart-context";
import type { Product } from "@/types/database";

type Props = {
  product: Product;
  quantity?: number;
  size?: string;
  color?: string;
  disabled?: boolean;
};

export function AddToCartButton({ product, quantity = 1, size, color, disabled }: Props) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => addItem(product, quantity, size, color)}
      className="w-full sm:w-auto px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      Add to Cart
    </button>
  );
}
