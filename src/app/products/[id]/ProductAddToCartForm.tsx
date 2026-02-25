"use client";

import { useState } from "react";
import { AddToCartButton } from "./AddToCartButton";
import { AddToWishlistButton } from "@/components/AddToWishlistButton";
import type { Product } from "@/types/database";

type Props = { product: Product };

export function ProductAddToCartForm({ product }: Props) {
  const [size, setSize] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  const sizes = product.sizes ?? ["One Size"];
  const colors = product.colors ?? ["One"];
  const needsSize = sizes.length > 1;
  const needsColor = colors.length > 1;
  const canAdd = (!needsSize || size) && (!needsColor || color);

  return (
    <div className="mt-10 space-y-6">
      {sizes.length > 1 && (
        <div>
          <label htmlFor="size" className="block text-sm font-medium text-[var(--color-ink)] mb-2">
            Size
          </label>
          <select
            id="size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full max-w-[200px] px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          >
            <option value="">Select size</option>
            {sizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      {colors.length > 1 && (
        <div>
          <label htmlFor="color" className="block text-sm font-medium text-[var(--color-ink)] mb-2">
            Color
          </label>
          <select
            id="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full max-w-[200px] px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          >
            <option value="">Select color</option>
            {colors.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-[var(--color-ink)] mb-2">
          Quantity
        </label>
        <select
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
          className="w-full max-w-[120px] px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        <AddToCartButton
          product={product}
          quantity={quantity}
          size={needsSize ? size || undefined : undefined}
          color={needsColor ? color || undefined : undefined}
          disabled={!canAdd}
        />
        <AddToWishlistButton product={product} variant="full" />
      </div>
    </div>
  );
}
