"use client";

import { useCart } from "@/lib/cart-context";
import type { Product } from "@/types/database";

type Props = {
  product: Product;
};

export function AddToCartButton({ product }: Props) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className="w-full sm:w-auto px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2"
    >
      Add to Cart
    </button>
  );
}
