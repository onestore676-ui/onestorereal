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

const CART_STORAGE_KEY = "onestore-cart";

export type CartItem = Product & {
  quantity: number;
  size?: string;
  color?: string;
};

function serializeCartItem(item: CartItem): Record<string, unknown> {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    price: Number(item.price),
    image_url: item.image_url,
    category: item.category,
    store: item.store,
    material: item.material,
    sizes: item.sizes,
    subcategory: item.subcategory,
    colors: item.colors,
    created_at: item.created_at,
    quantity: item.quantity,
    size: item.size ?? "",
    color: item.color ?? "",
  };
}

function deserializeCartItem(data: Record<string, unknown>): CartItem | null {
  const id = data.id as string;
  const quantity = Number(data.quantity) || 1;
  if (!id || quantity < 1) return null;
  return {
    id,
    name: (data.name as string) ?? "",
    description: (data.description as string) ?? null,
    price: Number(data.price) ?? 0,
    image_url: (data.image_url as string) ?? null,
    category: (data.category as string) ?? null,
    store: (data.store as string) ?? null,
    material: (data.material as string) ?? null,
    sizes: (data.sizes as string[]) ?? null,
    subcategory: (data.subcategory as string) ?? null,
    colors: (data.colors as string[]) ?? null,
    created_at: (data.created_at as string) ?? "",
    quantity,
    size: (data.size as string) || undefined,
    color: (data.color as string) || undefined,
  };
}

function getLocalCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as Record<string, unknown>[];
    return arr.map(deserializeCartItem).filter((x): x is CartItem => x !== null);
  } catch {
    return [];
  }
}

function setLocalCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(items.map(serializeCartItem))
    );
  } catch {
    // ignore
  }
}

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, size?: string, color?: string) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  loading: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function cartItemKey(item: CartItem): string {
  return `${item.id}:${item.size ?? ""}:${item.color ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => getLocalCart());
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const fetchSupabaseCart = useCallback(async () => {
    if (!supabase || !user?.id) return [];
    const { data: rows } = await supabase
      .from("carts")
      .select("product_id, quantity, size, color, products(*)")
      .eq("user_id", user.id);
    if (!rows?.length) return [];
    return rows
      .map((r: { product_id: string; quantity: number; size: string | null; color: string | null; products: Product | Product[] | null }) => {
        const p = Array.isArray(r.products) ? r.products[0] : r.products;
        if (!p) return null;
        return {
          ...p,
          quantity: r.quantity,
          size: r.size ?? undefined,
          color: r.color ?? undefined,
        } as CartItem;
      })
      .filter((x): x is CartItem => x !== null);
  }, [supabase, user?.id]);

  const syncToSupabase = useCallback(
    async (cartItems: CartItem[]) => {
      if (!supabase || !user?.id) return;
      await supabase.from("carts").delete().eq("user_id", user.id);
      if (cartItems.length === 0) return;
      await supabase.from("carts").insert(
        cartItems.map((item) => ({
          user_id: user.id,
          product_id: item.id,
          quantity: item.quantity,
          size: item.size || null,
          color: item.color || null,
        }))
      );
    },
    [supabase, user?.id]
  );

  useEffect(() => {
    if (authLoading) return;

    const run = async () => {
      if (user?.id) {
        const localCart = getLocalCart();
        if (localCart.length === 0) {
          setLoading(true);
        }
        const dbCart = await fetchSupabaseCart();

        if (localCart.length > 0) {
          const merged = new Map<string, CartItem>();
          for (const item of dbCart) {
            merged.set(cartItemKey(item), item);
          }
          for (const item of localCart) {
            const key = cartItemKey(item);
            const existing = merged.get(key);
            if (existing) {
              merged.set(key, { ...existing, quantity: existing.quantity + item.quantity });
            } else {
              merged.set(key, item);
            }
          }
          const mergedArr = Array.from(merged.values());
          await syncToSupabase(mergedArr);
          setLocalCart([]);
          setItems(mergedArr);
        } else {
          setItems(dbCart);
        }
      } else {
        setItems(getLocalCart());
      }
      setLoading(false);
    };

    run();
  }, [user?.id, authLoading, fetchSupabaseCart, syncToSupabase]);

  const persistCart = useCallback(
    (newItems: CartItem[]) => {
      if (user?.id && supabase) {
        syncToSupabase(newItems);
      } else {
        setLocalCart(newItems);
      }
    },
    [user?.id, supabase, syncToSupabase]
  );

  const addItem = useCallback(
    (product: Product, quantity = 1, size?: string, color?: string) => {
      const newItem: CartItem = { ...product, quantity, size, color };
      setItems((prev) => {
        const key = cartItemKey(newItem);
        const existing = prev.find((i) => cartItemKey(i) === key);
        let next: CartItem[];
        if (existing) {
          next = prev.map((i) =>
            cartItemKey(i) === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        } else {
          next = [...prev, newItem];
        }
        if (user?.id && supabase) {
          syncToSupabase(next);
        } else {
          setLocalCart(next);
        }
        return next;
      });
    },
    [user?.id, supabase, syncToSupabase]
  );

  const removeItem = useCallback(
    (productId: string, size?: string, color?: string) => {
      setItems((prev) => {
        const next = prev.filter(
          (i) =>
            !(i.id === productId && (i.size ?? "") === (size ?? "") && (i.color ?? "") === (color ?? ""))
        );
        if (user?.id && supabase) {
          syncToSupabase(next);
        } else {
          setLocalCart(next);
        }
        return next;
      });
    },
    [user?.id, supabase, syncToSupabase]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number, size?: string, color?: string) => {
      if (quantity <= 0) {
        removeItem(productId, size, color);
        return;
      }
      setItems((prev) => {
        const next = prev.map((i) =>
          i.id === productId && (i.size ?? "") === (size ?? "") && (i.color ?? "") === (color ?? "")
            ? { ...i, quantity }
            : i
        );
        if (user?.id && supabase) {
          syncToSupabase(next);
        } else {
          setLocalCart(next);
        }
        return next;
      });
    },
    [removeItem, user?.id, supabase, syncToSupabase]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    if (user?.id && supabase) {
      supabase.from("carts").delete().eq("user_id", user.id);
    }
    setLocalCart([]);
  }, [user?.id, supabase]);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
      loading,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice, loading]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
