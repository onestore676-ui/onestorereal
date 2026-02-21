import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { notFound } from "next/navigation";
import { AddToCartButton } from "./AddToCartButton";
type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  if (!isSupabaseConfigured()) return { title: "Product — OneStore" };
  const supabase = await createClient();
  if (!supabase) return { title: "Product — OneStore" };
  const { data: product } = await supabase
    .from("products")
    .select("name")
    .eq("id", id)
    .single();

  if (!product) return { title: "Product not found" };
  return { title: `${product.name} — OneStore` };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    return <ProductPlaceholder />;
  }

  const supabase = await createClient();
  if (!supabase) {
    return <ProductPlaceholder />;
  }

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) notFound();

  return <ProductContent product={product} />;
}

function ProductPlaceholder() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] mb-8 transition-colors"
      >
        ← Back to shop
      </Link>

      <div className="rounded border border-[var(--color-border)] bg-[var(--color-cream)] p-8 text-center">
        <p className="text-[var(--color-muted)] mb-4">
          Supabase is not configured. Connect Supabase to view product details.
        </p>
        <p className="text-sm text-[var(--color-muted)]">
          Copy .env.local.example to .env.local and configure NEXT_PUBLIC_SUPABASE_URL and
          NEXT_PUBLIC_SUPABASE_ANON_KEY.
        </p>
      </div>
    </div>
  );
}

function ProductContent({ product }: { product: import("@/types/database").Product }) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Number(product.price));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] mb-8 transition-colors"
      >
        ← Back to shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-border)]">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[var(--color-muted)]">
              No image
            </div>
          )}
        </div>

        <div className="flex flex-col">
          {product.category && (
            <span className="text-xs font-medium tracking-wider uppercase text-[var(--color-muted)]">
              {product.category}
            </span>
          )}
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[var(--color-ink)] mt-2">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl text-[var(--color-accent)] font-medium">
            {formattedPrice}
          </p>
          {product.description && (
            <p className="mt-6 text-[var(--color-muted)] leading-relaxed">
              {product.description}
            </p>
          )}
          <div className="mt-10">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
