import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/database";

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export const revalidate = 60;

export default async function ShopPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const hasSupabase = isSupabaseConfigured();

  let products: Product[] | null = null;
  let error: { message: string } | null = null;

  if (hasSupabase) {
    const supabase = await createClient();
    if (supabase) {
      let query = supabase.from("products").select("*").order("created_at", { ascending: false });
      if (category) {
        query = query.eq("category", category);
      }
      const result = await query;
      products = result.data;
      error = result.error;
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {category && (
        <h1 className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)] mb-8">
          {category}
        </h1>
      )}
      {!hasSupabase || error ? (
        <div className="rounded border border-[var(--color-border)] bg-[var(--color-cream)] p-8 text-center">
          <p className="text-[var(--color-muted)] mb-4">
            {!hasSupabase
              ? "Supabase is not configured."
              : "Unable to load products."}
          </p>
          <p className="text-sm text-[var(--color-muted)]">
            Copy .env.local.example to .env.local and run the migration.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {(products ?? []).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
      {!error && (!products || products.length === 0) && hasSupabase && (
        <p className="text-[var(--color-muted)] text-center py-12">
          No products in this category.
        </p>
      )}
    </div>
  );
}
