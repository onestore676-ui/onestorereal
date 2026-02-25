"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/lib/auth-context";
import type { Product } from "@/types/database";

const WISHLIST_STORAGE_KEY = "onestore-wishlist";

function getLocalWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as string[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function setLocalWishlist(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

type WishlistContextValue = {
  items: Product[];
  productIds: Set<string>;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  loading: boolean;
  isLoggedIn: boolean;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchSupabaseWishlist = useCallback(async () => {
    if (!supabase || !user?.id) return [];
    const { data: rows } = await supabase
      .from("wishlists")
      .select("product_id, products(*)")
      .eq("user_id", user.id);
    if (!rows?.length) return [];
    return rows
      .map((r: { product_id: string; products: Product | Product[] | null }) => {
        const p = Array.isArray(r.products) ? r.products[0] : r.products;
        return p;
      })
      .filter((p): p is Product => p != null);
  }, [supabase, user?.id]);

  const syncToSupabase = useCallback(
    async (productIds: string[]) => {
      if (!supabase || !user?.id) return;
      await supabase.from("wishlists").delete().eq("user_id", user.id);
      if (productIds.length > 0) {
        await supabase.from("wishlists").insert(
          productIds.map((product_id) => ({
            user_id: user.id,
            product_id,
          }))
        );
      }
    },
    [supabase, user?.id]
  );

  useEffect(() => {
    if (authLoading) return;

    const run = async () => {
      setLoading(true);
      if (user?.id) {
        const localIds = getLocalWishlist();
        const dbItems = await fetchSupabaseWishlist();
        const dbIds = new Set(dbItems.map((p) => p.id));

        if (localIds.length > 0) {
          const mergedIds = new Set([...Array.from(dbIds), ...localIds]);
          if (mergedIds.size > dbIds.size) {
            const toFetch = localIds.filter((id) => !dbIds.has(id));
            if (toFetch.length > 0 && supabase) {
              const { data: products } = await supabase
                .from("products")
                .select("*")
                .in("id", toFetch);
              const merged = dbItems.slice();
              for (const p of products ?? []) {
                if (!dbIds.has(p.id)) merged.push(p);
              }
              await syncToSupabase(Array.from(mergedIds));
              setLocalWishlist([]);
              setItems(merged);
            } else {
              setItems(dbItems);
            }
          } else {
            setItems(dbItems);
          }
        } else {
          setItems(dbItems);
        }
      } else {
        const localIds = getLocalWishlist();
        if (localIds.length > 0 && supabase) {
          const { data: products } = await supabase
            .from("products")
            .select("*")
            .in("id", localIds);
          setItems((products as Product[]) ?? []);
        } else {
          setItems([]);
        }
      }
      setLoading(false);
    };

    run();
  }, [user?.id, authLoading, fetchSupabaseWishlist, syncToSupabase, supabase]);

  const persistWishlist = useCallback(
    (newItems: Product[]) => {
      const ids = newItems.map((p) => p.id);
      setItems(newItems);
      if (user?.id && supabase) {
        syncToSupabase(ids);
      } else {
        setLocalWishlist(ids);
      }
    },
    [user?.id, supabase, syncToSupabase]
  );

  const addItem = useCallback(
    (product: Product) => {
      setItems((prev) => {
        if (prev.some((i) => i.id === product.id)) return prev;
        const next = [...prev, product];
        persistWishlist(next);
        return next;
      });
    },
    [persistWishlist]
  );

  const removeItem = useCallback(
    (productId: string) => {
      setItems((prev) => {
        const next = prev.filter((i) => i.id !== productId);
        persistWishlist(next);
        return next;
      });
    },
    [persistWishlist]
  );

  const toggleItem = useCallback(
    (product: Product) => {
      setItems((prev) => {
        const exists = prev.some((i) => i.id === product.id);
        const next = exists
          ? prev.filter((i) => i.id !== product.id)
          : [...prev, product];
        persistWishlist(next);
        return next;
      });
    },
    [persistWishlist]
  );

  const isInWishlist = useCallback(
    (productId: string) => items.some((i) => i.id === productId),
    [items]
  );

  const productIds = useMemo(() => new Set(items.map((i) => i.id)), [items]);

  const value = useMemo(
    () => ({
      items,
      productIds,
      addItem,
      removeItem,
      toggleItem,
      isInWishlist,
      loading,
      isLoggedIn: !!user,
    }),
    [items, productIds, addItem, removeItem, toggleItem, isInWishlist, loading, user]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
