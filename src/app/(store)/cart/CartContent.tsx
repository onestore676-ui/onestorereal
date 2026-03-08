"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatZAR } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 1000;
const STANDARD_SHIPPING = 99;

function getShipping(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

export function CartContent() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, loading } =
    useCart();

  const subtotal = totalPrice;
  const shipping = getShipping(subtotal);
  const total = subtotal + shipping;

  if (loading) {
    return (
      <div className="mt-8 flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded border border-[var(--color-border)] p-12 text-center">
        <p className="text-[var(--color-muted)]">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-4 inline-block px-6 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => {
            const itemKey = `${item.id}:${item.size ?? ""}:${item.color ?? ""}`;
            const lineTotal = Number(item.price) * item.quantity;

            return (
              <div
                key={itemKey}
                className="flex gap-4 sm:gap-6 py-6 border-b border-[var(--color-border)]"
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
                  {(item.size || item.color) && (
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      {[item.size, item.color].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="mt-2 text-[var(--color-accent)] font-medium">
                    {formatZAR(lineTotal)}
                  </p>
                  <div className="mt-3 flex items-center gap-3 flex-wrap">
                    <div className="flex items-center border border-[var(--color-border)] rounded-sm">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1,
                            item.size,
                            item.color
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-10 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1,
                            item.size,
                            item.color
                          )
                        }
                        className="w-8 h-8 flex items-center justify-center text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.id, item.size, item.color)
                      }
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

        <div>
          <div className="sticky top-24 border border-[var(--color-border)] rounded-sm p-6 bg-[var(--color-cream)]">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)] mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Subtotal</span>
                <span>{formatZAR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-muted)]">Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    formatZAR(shipping)
                  )}
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex justify-between font-semibold text-[var(--color-ink)]">
              <span>Total</span>
              <span className="text-[var(--color-accent)]">{formatZAR(total)}</span>
            </div>
            {subtotal < FREE_SHIPPING_THRESHOLD && (
              <p className="mt-3 text-xs text-[var(--color-muted)]">
                Add {formatZAR(FREE_SHIPPING_THRESHOLD - subtotal)} more for free
                shipping
              </p>
            )}
            <Link
              href="/checkout"
              className="mt-6 block w-full text-center px-6 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="mt-3 block text-center text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
