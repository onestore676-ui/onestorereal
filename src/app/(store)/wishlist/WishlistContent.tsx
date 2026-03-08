"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/lib/wishlist-context";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { AddToWishlistButton } from "@/components/AddToWishlistButton";
import { formatZAR } from "@/lib/format";

export function WishlistContent() {
  const { items, loading } = useWishlist();
  const { addItem } = useCart();
  const { user } = useAuth();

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
        <p className="text-[var(--color-muted)]">Your wishlist is empty.</p>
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
      {!user && (
        <div className="mb-6 p-4 rounded border border-[var(--color-accent)]/50 bg-[var(--color-accent)]/10 text-center">
          <p className="text-sm text-[var(--color-ink)]">
            Sign in to save your wishlist across devices.
          </p>
          <Link
            href="/wishlist?auth=1"
            className="mt-2 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline"
          >
            Sign in
          </Link>
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((product) => {
          const formattedPrice = formatZAR(Number(product.price));

          return (
            <div
              key={product.id}
              className="group border border-[var(--color-border)] rounded overflow-hidden bg-[var(--color-cream)]"
            >
              <Link href={`/products/${product.id}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-border)]">
                  {product.image_url ? (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-[var(--color-muted)] text-sm">
                      No image
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-4 flex flex-col">
                <Link
                  href={`/products/${product.id}`}
                  className="font-[family-name:var(--font-display)] text-lg text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {formattedPrice}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => addItem(product)}
                    className="flex-1 px-4 py-2 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
                  >
                    Add to Cart
                  </button>
                  <AddToWishlistButton
                    product={product}
                    variant="full"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8">
        <Link
          href="/shop"
          className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)]"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
