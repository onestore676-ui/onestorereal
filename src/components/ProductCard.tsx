import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/database";
import { AddToWishlistButton } from "@/components/AddToWishlistButton";
import { formatZAR } from "@/lib/format";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = formatZAR(Number(product.price));

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-border)]">
        <div className="absolute top-3 right-3 z-10">
          <AddToWishlistButton product={product} stopPropagation />
        </div>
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
        {product.category && (
          <span className="absolute top-3 left-3 text-xs font-medium tracking-wider uppercase text-[var(--color-ink)] bg-[var(--color-cream)]/90 px-2 py-1">
            {product.category}
          </span>
        )}
      </div>
      <div className="mt-4">
        <h3 className="font-[family-name:var(--font-display)] text-lg text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{formattedPrice}</p>
      </div>
    </Link>
  );
}
