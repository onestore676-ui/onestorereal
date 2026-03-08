"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { formatZAR } from "@/lib/format";
import { getMapsUrlFromAddress } from "@/lib/stores";
import type { Database } from "@/types/database";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type Order = Database["public"]["Tables"]["orders"]["Row"];
type SavedPaymentMethod = Database["public"]["Tables"]["saved_payment_methods"]["Row"];

type OrderItem = {
  id?: string;
  name?: string;
  quantity?: number;
  price?: number;
  image_url?: string;
  size?: string;
  color?: string;
};

export default function AccountPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading, signOut, refreshProfile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<SavedPaymentMethod[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingPayments, setLoadingPayments] = useState(true);
  const [profileForm, setProfileForm] = useState({ full_name: "", email: "" });
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({ card_last_four: "", card_brand: "Visa", is_default: false });
  const [cardSaving, setCardSaving] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    if (!authLoading && !user) return;
    if (profile) {
      setProfileForm({
        full_name: profile.full_name || "",
        email: profile.email || user?.email || "",
      });
    }
  }, [authLoading, user, profile]);

  useEffect(() => {
    if (!user?.id || !supabase) return;

    const fetchOrders = async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setOrders((data as Order[]) || []);
      setLoadingOrders(false);
    };

    const fetchPayments = async () => {
      const { data } = await supabase
        .from("saved_payment_methods")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });
      setPaymentMethods((data as SavedPaymentMethod[]) || []);
      setLoadingPayments(false);
    };

    fetchOrders();
    fetchPayments();
  }, [user?.id, supabase]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user?.id) return;
    setProfileSaving(true);
    setProfileError(null);
    setProfileSuccess(null);

    const nameChanged = profileForm.full_name !== (profile?.full_name ?? "");
    const emailChanged = profileForm.email !== (profile?.email ?? user?.email ?? "");

    if (emailChanged && profileForm.email) {
      const { error: authError } = await supabase.auth.updateUser({
        email: profileForm.email,
      });
      if (authError) {
        setProfileError(authError.message);
        setProfileSaving(false);
        return;
      }
    }

    if (nameChanged) {
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: profileForm.full_name || null })
        .eq("id", user.id);
      if (error) {
        setProfileError(error.message);
        setProfileSaving(false);
        return;
      }
    }

    setProfileSaving(false);
    await refreshProfile();
    if (emailChanged) {
      setProfileSuccess("Check your email to confirm the address change.");
    }
  };

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user?.id) return;
    const lastFour = newCard.card_last_four.replace(/\D/g, "").slice(-4);
    if (lastFour.length !== 4) {
      setCardError("Enter the last 4 digits of your card.");
      return;
    }
    setCardSaving(true);
    setCardError(null);
    const isFirst = paymentMethods.length === 0;
    const { error } = await supabase.from("saved_payment_methods").insert({
      user_id: user.id,
      card_last_four: lastFour,
      card_brand: newCard.card_brand,
      is_default: isFirst || newCard.is_default,
    });
    setCardSaving(false);
    if (error) {
      setCardError(error.message);
      return;
    }
    setNewCard({ card_last_four: "", card_brand: "Visa", is_default: false });
    setShowAddCard(false);
    const { data } = await supabase
      .from("saved_payment_methods")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });
    setPaymentMethods((data as SavedPaymentMethod[]) || []);
  };

  const handleDeleteCard = async (id: string) => {
    if (!supabase) return;
    await supabase.from("saved_payment_methods").delete().eq("id", id);
    setPaymentMethods((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSetDefaultCard = async (id: string) => {
    if (!supabase || !user?.id) return;
    await supabase
      .from("saved_payment_methods")
      .update({ is_default: false })
      .eq("user_id", user.id);
    await supabase.from("saved_payment_methods").update({ is_default: true }).eq("id", id);
    setPaymentMethods((prev) =>
      prev.map((p) => ({ ...p, is_default: p.id === id }))
    );
  };

  const handleLogOut = async () => {
    await signOut();
    router.push("/");
  };

  if (authLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center text-[var(--color-muted)]">
        Loading…
      </div>
    );
  }

  if (!user) {
    router.replace("/?auth=1");
    return null;
  }

  const displayName = profile?.full_name || user.email?.split("@")[0] || "there";
  const initial = (profile?.full_name || user.email || "?").charAt(0).toUpperCase();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex items-center gap-6 mb-12">
        <div className="w-16 h-16 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-2xl font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)] border border-[var(--color-accent)]/40">
          {initial}
        </div>
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-ink)]">
            Hello, {displayName}
          </h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">{user.email}</p>
        </div>
      </div>

      {/* My Orders */}
      <section className="mb-12">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)] mb-4">
          My Orders
        </h2>
        {loadingOrders ? (
          <p className="text-[var(--color-muted)] text-sm">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="border border-[var(--color-border)] rounded-sm p-8 text-center text-[var(--color-muted)]">
            No orders yet
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const orderItems = (order.items as OrderItem[]) || [];
              const orderNum = (order as { order_number?: string | null }).order_number ?? order.id.slice(0, 8).toUpperCase();
              const isExpanded = expandedOrderId === order.id;
              const collectOrder = order as { collect_in_store?: boolean; store_name?: string | null; store_address?: string | null };
              const isCollect = collectOrder.collect_in_store ?? false;
              const statusLabel = order.status === "ready_for_collection"
                ? "Ready for Collection"
                : order.status === "collected"
                  ? "Collected"
                  : order.status;
              return (
                <div
                  key={order.id}
                  className="border border-[var(--color-border)] rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedOrderId(isExpanded ? null : order.id)
                    }
                    className="w-full p-6 text-left flex flex-wrap items-center justify-between gap-4 hover:bg-[var(--color-border)]/30 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)]">
                        {orderNum}
                      </span>
                      <span className="text-xs font-medium tracking-wider uppercase text-[var(--color-muted)]">
                        {new Date(order.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="px-2 py-0.5 text-xs font-medium bg-[var(--color-border)] rounded-sm">
                        {statusLabel}
                      </span>
                      {isCollect && collectOrder.store_name && (
                        <span className="text-xs text-[var(--color-muted)]">
                          {collectOrder.store_name}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--color-accent)]">
                        {formatZAR(Number(order.total))}
                      </span>
                      <span
                        className={`transform transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      >
                        ▼
                      </span>
                    </div>
                  </button>
                  {isExpanded && (
                    <div className="border-t border-[var(--color-border)] p-6 bg-[var(--color-cream)]/50">
                      {isCollect && collectOrder.store_name && collectOrder.store_address && (
                        <div className="mb-4 pb-4 border-b border-[var(--color-border)]">
                          <p className="text-sm font-medium text-[var(--color-ink)]">
                            {collectOrder.store_name}
                          </p>
                          <p className="text-sm text-[var(--color-muted)]">
                            {collectOrder.store_address}
                          </p>
                          <a
                            href={getMapsUrlFromAddress(collectOrder.store_address)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-block text-sm font-medium text-[var(--color-accent)] hover:underline"
                          >
                            Get Directions
                          </a>
                        </div>
                      )}
                      <div className="space-y-4">
                        {orderItems.map((item, i) => (
                          <div
                            key={item.id ?? i}
                            className="flex gap-4 items-center"
                          >
                            <div className="relative w-16 h-16 flex-shrink-0 bg-[var(--color-border)] overflow-hidden rounded-sm">
                              {item.image_url ? (
                                <Image
                                  src={item.image_url}
                                  alt={item.name ?? "Product"}
                                  fill
                                  className="object-cover"
                                  sizes="64px"
                                />
                              ) : (
                                <div className="absolute inset-0 flex items-center justify-center text-[var(--color-muted)] text-xs">
                                  —
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-[var(--color-ink)]">
                                {item.name}
                              </p>
                              {(item.size || item.color) && (
                                <p className="text-xs text-[var(--color-muted)]">
                                  {[item.size, item.color].filter(Boolean).join(" · ")}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {formatZAR((item.price ?? 0) * (item.quantity ?? 1))}
                              </p>
                              <p className="text-xs text-[var(--color-muted)]">
                                Qty: {item.quantity ?? 1}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Returns */}
      <section className="mb-12">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)] mb-4">
          Returns
        </h2>
        <div className="border border-[var(--color-border)] rounded-sm p-6">
          <p className="text-sm text-[var(--color-muted)] mb-4">
            Items may be returned within 30 days of delivery for a full refund. Initiate
            a return and we&apos;ll send you a prepaid shipping label.
          </p>
          <button
            type="button"
            className="px-5 py-2.5 border border-[var(--color-ink)] text-[var(--color-ink)] text-sm font-medium rounded-sm hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)] transition-colors"
          >
            Start a Return
          </button>
        </div>
      </section>

      {/* Account Settings */}
      <section className="mb-12">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)] mb-4">
          Account Settings
        </h2>
        <form
          onSubmit={handleSaveProfile}
          className="border border-[var(--color-border)] rounded-sm p-6 space-y-4 max-w-md"
        >
          {profileError && (
            <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-sm">
              {profileError}
            </div>
          )}
          {profileSuccess && (
            <div className="text-sm text-green-700 bg-green-50 px-4 py-2 rounded-sm">
              {profileSuccess}
            </div>
          )}
          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium text-[var(--color-ink)] mb-1">
              Full name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profileForm.full_name}
              onChange={(e) => setProfileForm((p) => ({ ...p, full_name: e.target.value }))}
              className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </div>
          <div>
            <label htmlFor="profile-email" className="block text-sm font-medium text-[var(--color-ink)] mb-1">
              Email
            </label>
            <input
              id="profile-email"
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Changing email will send a confirmation link to the new address.
            </p>
          </div>
          <button
            type="submit"
            disabled={profileSaving}
            className="px-5 py-2.5 bg-[var(--color-ink)] text-[var(--color-cream)] text-sm font-medium rounded-sm hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {profileSaving ? "Saving…" : "Save"}
          </button>
        </form>
      </section>

      {/* Payment Methods */}
      <section className="mb-12">
        <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)] mb-4">
          Payment Methods
        </h2>
        {loadingPayments ? (
          <p className="text-[var(--color-muted)] text-sm">Loading…</p>
        ) : (
          <div className="space-y-4">
            {paymentMethods.map((pm) => (
              <div
                key={pm.id}
                className="flex items-center justify-between border border-[var(--color-border)] rounded-sm p-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[var(--color-ink)] font-medium">
                    {pm.card_brand} •••• {pm.card_last_four}
                  </span>
                  {pm.is_default && (
                    <span className="text-xs font-medium text-[var(--color-muted)] uppercase">
                      Default
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {!pm.is_default && (
                    <button
                      type="button"
                      onClick={() => handleSetDefaultCard(pm.id)}
                      className="text-sm text-[var(--color-accent)] hover:underline"
                    >
                      Set default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteCard(pm.id)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {showAddCard ? (
              <form
                onSubmit={handleAddCard}
                className="border border-[var(--color-border)] rounded-sm p-6 space-y-4"
              >
                {cardError && (
                  <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-sm">
                    {cardError}
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Last 4 digits
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="1234"
                    value={newCard.card_last_four}
                    onChange={(e) =>
                      setNewCard((c) => ({ ...c, card_last_four: e.target.value }))
                    }
                    className="w-full max-w-[120px] px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Brand
                  </label>
                  <select
                    value={newCard.card_brand}
                    onChange={(e) =>
                      setNewCard((c) => ({ ...c, card_brand: e.target.value }))
                    }
                    className="w-full max-w-[160px] px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  >
                    <option value="Visa">Visa</option>
                    <option value="Mastercard">Mastercard</option>
                    <option value="Amex">Amex</option>
                    <option value="Discover">Discover</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newCard.is_default}
                    onChange={(e) =>
                      setNewCard((c) => ({ ...c, is_default: e.target.checked }))
                    }
                    className="rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                  />
                  <span className="text-sm text-[var(--color-ink)]">Set as default</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddCard(false);
                      setCardError(null);
                    }}
                    className="px-4 py-2.5 border border-[var(--color-border)] rounded-sm text-[var(--color-ink)] hover:bg-[var(--color-border)]/30 text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={cardSaving}
                    className="px-4 py-2.5 bg-[var(--color-ink)] text-[var(--color-cream)] text-sm font-medium rounded-sm hover:opacity-90 disabled:opacity-60"
                  >
                    {cardSaving ? "Adding…" : "Add card"}
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowAddCard(true)}
                className="w-full py-4 border-2 border-dashed border-[var(--color-border)] rounded-sm text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors text-sm font-medium"
              >
                + Add a payment method
              </button>
            )}
          </div>
        )}
      </section>

      {/* Log Out */}
      <section className="pt-8 border-t border-[var(--color-border)]">
        <button
          type="button"
          onClick={handleLogOut}
          className="px-6 py-3 border border-[var(--color-ink)] text-[var(--color-ink)] font-medium text-sm rounded-sm hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)] transition-colors"
        >
          Log Out
        </button>
      </section>
    </div>
  );
}
