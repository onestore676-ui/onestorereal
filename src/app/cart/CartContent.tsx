"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export function CartContent() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } =
    useCart();

  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(totalPrice);

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded border border-[var(--color-border)] p-12 text-center">
        <p className="text-[var(--color-muted)]">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-4 inline-block text-[var(--color-accent)] font-medium hover:underline"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="space-y-6">
        {items.map((item) => {
          const formattedPrice = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
          }).format(Number(item.price) * item.quantity);

          return (
            <div
              key={item.id}
              className="flex gap-6 py-6 border-b border-[var(--color-border)]"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 overflow-hidden bg-[var(--color-border)]">
                {item.image_url ? (
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-[var(--color-muted)] text-xs">
                    No image
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.id}`}
                  className="font-[family-name:var(--font-display)] text-lg text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                >
                  {item.name}
                </Link>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {formattedPrice}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <select
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.id, parseInt(e.target.value, 10))
                    }
                    className="text-sm border border-[var(--color-border)] rounded bg-[var(--color-cream)] px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-sm text-[var(--color-muted)] hover:text-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <p className="text-lg font-medium">
          Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"}):{" "}
          <span className="text-[var(--color-accent)]">{formattedTotal}</span>
        </p>
        <Link
          href="/shop"
          className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        >
          Continue shopping
        </Link>
      </div>

      <p className="mt-6 text-sm text-[var(--color-muted)]">
        Checkout is not implemented. This is a demo cart.
      </p>
    </div>
  );
}
