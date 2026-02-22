import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ProductCard } from "@/components/ProductCard";
import { ShopPageClient } from "./ShopPageClient";
import type { Product } from "@/types/database";

type Props = {
  searchParams: Promise<{
    category?: string;
    price_min?: string;
    price_max?: string;
    store?: string;
    material?: string;
    size?: string;
    subcategory?: string;
  }>;
};

export const revalidate = 60;

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams;
  const {
    category,
    price_min,
    price_max,
    store,
    material,
    size,
    subcategory,
  } = params;

  const hasSupabase = isSupabaseConfigured();

  let products: Product[] | null = null;
  let error: { message: string } | null = null;

  if (hasSupabase) {
    const supabase = await createClient();
    if (supabase) {
      let query = supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (category) {
        query = query.eq("category", category);
      }
      if (price_min != null) {
        query = query.gte("price", parseFloat(price_min));
      }
      if (price_max != null) {
        query = query.lte("price", parseFloat(price_max));
      }
      const storeList = store ? store.split(",").filter(Boolean) : [];
      if (storeList.length > 0) {
        query = query.in("store", storeList);
      }
      const materialList = material ? material.split(",").filter(Boolean) : [];
      if (materialList.length > 0) {
        query = query.in("material", materialList);
      }
      const sizeList = size ? size.split(",").filter(Boolean) : [];
      if (sizeList.length > 0) {
        query = query.overlaps("sizes", sizeList);
      }
      const subcategoryList = subcategory
        ? subcategory.split(",").filter(Boolean)
        : [];
      if (subcategoryList.length > 0) {
        query = query.in("subcategory", subcategoryList);
      }

      const result = await query;
      products = result.data;
      error = result.error;
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <Suspense
        fallback={
          <div className="flex gap-10">
            <div className="h-96 w-64 shrink-0 animate-pulse rounded bg-[var(--color-border)]" />
            <div className="flex-1" />
          </div>
        }
      >
        <ShopPageClient>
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
          {!error &&
            (!products || products.length === 0) &&
            hasSupabase && (
              <p className="text-[var(--color-muted)] text-center py-12">
                No products match your filters.
              </p>
            )}
        </ShopPageClient>
      </Suspense>
    </div>
  );
}
