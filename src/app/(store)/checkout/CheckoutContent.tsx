"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { createClient } from "@/lib/supabase/client";
import { formatZAR } from "@/lib/format";
import { STORES, getStoreById, getMapsUrl, getEstimatedReadyDate } from "@/lib/stores";

const FREE_SHIPPING_THRESHOLD = 1000;
const STANDARD_SHIPPING = 99;
const EXPRESS_SHIPPING = 199;

const STEPS = ["Delivery", "Review", "Payment", "Confirmation"];

type DeliveryForm = {
  full_name: string;
  email: string;
  phone: string;
  street: string;
  suburb: string;
  city: string;
  province: string;
  postal_code: string;
  delivery_method: "standard" | "express" | "collect";
  save_address: boolean;
  selected_store_id: string;
};

function getShipping(subtotal: number, method: "standard" | "express" | "collect"): number {
  if (method === "collect") return 0;
  if (subtotal >= FREE_SHIPPING_THRESHOLD && method === "standard") return 0;
  return method === "express" ? EXPRESS_SHIPPING : STANDARD_SHIPPING;
}

export function CheckoutContent() {
  const router = useRouter();
  const { items, totalPrice, clearCart, loading: cartLoading } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState<DeliveryForm>({
    full_name: "",
    email: user?.email ?? "",
    phone: "",
    street: "",
    suburb: "",
    city: "",
    province: "",
    postal_code: "",
    delivery_method: "standard",
    save_address: true,
    selected_store_id: "",
  });
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [paying, setPaying] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const supabase = createClient();

  const subtotal = totalPrice;
  const shipping = getShipping(subtotal, delivery.delivery_method);
  const total = subtotal + shipping;

  useEffect(() => {
    if (user?.email && !delivery.email) {
      setDelivery((d) => ({ ...d, email: user.email ?? "" }));
    }
  }, [user?.email, delivery.email]);

  useEffect(() => {
    if (!user?.id || !supabase || step > 1) return;
    const loadAddress = async () => {
      const { data } = await supabase
        .from("addresses")
        .select("*")
        .eq("user_id", user.id)
        .eq("is_default", true)
        .limit(1)
        .single();
      if (data) {
        setDelivery((d) => ({
          ...d,
          full_name: data.full_name ?? d.full_name,
          email: data.email ?? d.email,
          phone: data.phone ?? d.phone,
          street: data.street ?? d.street,
          suburb: data.suburb ?? d.suburb,
          city: data.city ?? d.city,
          province: data.province ?? d.province,
          postal_code: data.postal_code ?? d.postal_code,
        }));
      }
    };
    loadAddress();
  }, [user?.id, supabase, step]);

  if (cartLoading || items.length === 0) {
    if (!cartLoading && items.length === 0 && step < 4) {
      router.replace("/cart");
      return null;
    }
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-accent)] border-t-transparent" />
      </div>
    );
  }

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleDeliveryNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (delivery.delivery_method === "collect" && !delivery.selected_store_id) return;
    setStep(2);
  };

  const handleReviewNext = () => {
    setStep(3);
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);
    await new Promise((r) => setTimeout(r, 2000));
    setPaying(false);

    const ordNum = `OS-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    setOrderNumber(ordNum);
    setStep(4);

    const orderItems = items.map((i) => ({
      id: i.id,
      name: i.name,
      quantity: i.quantity,
      price: Number(i.price),
      image_url: i.image_url,
      size: i.size,
      color: i.color,
    }));

    if (supabase && user?.id) {
      const { data: order } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          status: delivery.delivery_method === "collect" ? "ready_for_collection" : "confirmed",
          total,
          items: orderItems,
          order_number: ordNum,
          delivery_address: delivery.delivery_method === "collect" ? null : {
            full_name: delivery.full_name,
            email: delivery.email,
            phone: delivery.phone,
            street: delivery.street,
            suburb: delivery.suburb,
            city: delivery.city,
            province: delivery.province,
            postal_code: delivery.postal_code,
          },
          delivery_method: delivery.delivery_method,
          collect_in_store: delivery.delivery_method === "collect",
          store_name: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.name ?? null : null,
          store_address: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.address ?? null : null,
        })
        .single();

      clearCart();

      await fetch("/api/order-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: ordNum,
          email: delivery.email,
          fullName: delivery.full_name,
          phone: delivery.phone,
          total,
          items: orderItems,
          deliveryMethod: delivery.delivery_method,
          storeName: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.name : undefined,
          storeAddress: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.address : undefined,
        }),
      });

      if (delivery.save_address && delivery.delivery_method !== "collect") {
        await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
        await supabase.from("addresses").insert({
          user_id: user.id,
          full_name: delivery.full_name,
          email: delivery.email,
          phone: delivery.phone,
          street: delivery.street,
          suburb: delivery.suburb || null,
          city: delivery.city,
          province: delivery.province,
          postal_code: delivery.postal_code,
          is_default: true,
        });
      }
    } else {
      clearCart();
      await fetch("/api/order-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: ordNum,
          email: delivery.email,
          fullName: delivery.full_name,
          phone: delivery.phone,
          total,
          items: orderItems,
          deliveryMethod: delivery.delivery_method,
          storeName: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.name : undefined,
          storeAddress: delivery.delivery_method === "collect" ? getStoreById(delivery.selected_store_id)?.address : undefined,
        }),
      });
    }
  };


  return (
    <div>
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between max-w-2xl mx-auto">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-col items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i + 1 <= step
                    ? "bg-[var(--color-accent)] text-[var(--color-cream)]"
                    : "bg-[var(--color-border)] text-[var(--color-muted)]"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`mt-2 text-xs font-medium hidden sm:block ${
                  i + 1 <= step ? "text-[var(--color-ink)]" : "text-[var(--color-muted)]"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 h-1 bg-[var(--color-border)] rounded-full overflow-hidden max-w-2xl mx-auto">
          <div
            className="h-full bg-[var(--color-accent)] transition-all duration-300"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Delivery */}
      {step === 1 && (
        <form onSubmit={handleDeliveryNext} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">
              Delivery method
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-4 border border-[var(--color-border)] rounded-sm cursor-pointer hover:bg-[var(--color-border)]/30">
                <input
                  type="radio"
                  name="delivery"
                  checked={delivery.delivery_method === "standard"}
                  onChange={() =>
                    setDelivery((d) => ({ ...d, delivery_method: "standard", selected_store_id: "" }))
                  }
                  className="text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                />
                <div>
                  <span className="font-medium">Standard (3–5 days)</span>
                  <span className="ml-2 text-[var(--color-accent)]">
                    {subtotal >= FREE_SHIPPING_THRESHOLD
                      ? "Free"
                      : formatZAR(STANDARD_SHIPPING)}
                  </span>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 border border-[var(--color-border)] rounded-sm cursor-pointer hover:bg-[var(--color-border)]/30">
                <input
                  type="radio"
                  name="delivery"
                  checked={delivery.delivery_method === "express"}
                  onChange={() =>
                    setDelivery((d) => ({ ...d, delivery_method: "express", selected_store_id: "" }))
                  }
                  className="text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                />
                <div>
                  <span className="font-medium">Express (1–2 days)</span>
                  <span className="ml-2 text-[var(--color-accent)]">
                    {formatZAR(EXPRESS_SHIPPING)}
                  </span>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 border border-[var(--color-border)] rounded-sm cursor-pointer hover:bg-[var(--color-border)]/30">
                <input
                  type="radio"
                  name="delivery"
                  checked={delivery.delivery_method === "collect"}
                  onChange={() =>
                    setDelivery((d) => ({ ...d, delivery_method: "collect" }))
                  }
                  className="text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                />
                <div>
                  <span className="font-medium">Collect in Store</span>
                  <span className="ml-2 text-green-600">Free</span>
                  <span className="ml-2 text-sm text-[var(--color-muted)]">
                    Ready in 2–3 business days
                  </span>
                </div>
              </label>
            </div>
          </div>

          {delivery.delivery_method === "collect" ? (
            <div>
              <label className="block text-sm font-medium text-[var(--color-ink)] mb-2">
                Select pickup store *
              </label>
              <div className="grid sm:grid-cols-2 gap-4">
                {STORES.map((store) => (
                  <div
                    key={store.id}
                    className={`p-4 border rounded-sm transition-colors ${
                      delivery.selected_store_id === store.id
                        ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5"
                        : "border-[var(--color-border)] hover:bg-[var(--color-border)]/20"
                    }`}
                  >
                    <p className="font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)]">
                      {store.name}
                    </p>
                    <p className="text-sm text-[var(--color-muted)] mt-0.5">
                      {store.mall}, {store.city}
                    </p>
                    <p className="text-xs text-[var(--color-muted)] mt-1">
                      {store.tradingHours}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setDelivery((d) => ({ ...d, selected_store_id: store.id }))
                      }
                      className={`mt-3 w-full py-2 text-sm font-medium rounded-sm transition-colors ${
                        delivery.selected_store_id === store.id
                          ? "bg-[var(--color-accent)] text-[var(--color-cream)]"
                          : "border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]"
                      }`}
                    >
                      {delivery.selected_store_id === store.id ? "Selected" : "Select"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    value={delivery.full_name}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, full_name: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={delivery.email}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, email: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={delivery.phone}
                  onChange={(e) =>
                    setDelivery((d) => ({ ...d, phone: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                  Street address *
                </label>
                <input
                  type="text"
                  required
                  value={delivery.street}
                  onChange={(e) =>
                    setDelivery((d) => ({ ...d, street: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Suburb
                  </label>
                  <input
                    type="text"
                    value={delivery.suburb}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, suburb: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={delivery.city}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, city: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Province *
                  </label>
                  <input
                    type="text"
                    required
                    value={delivery.province}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, province: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                    Postal code *
                  </label>
                  <input
                    type="text"
                    required
                    value={delivery.postal_code}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, postal_code: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                  />
                </div>
              </div>
              {user && (
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={delivery.save_address}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, save_address: e.target.checked }))
                    }
                    className="rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                  />
                  <span className="text-sm text-[var(--color-ink)]">
                    Save address to my profile
                  </span>
                </label>
              )}
            </>
          )}

          {delivery.delivery_method === "collect" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                  Full name *
                </label>
                <input
                  type="text"
                  required
                  value={delivery.full_name}
                  onChange={(e) =>
                    setDelivery((d) => ({ ...d, full_name: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={delivery.email}
                  onChange={(e) =>
                    setDelivery((d) => ({ ...d, email: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                />
              </div>
            </div>
          )}
          {delivery.delivery_method === "collect" && (
            <div>
              <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                Phone *
              </label>
              <input
                type="tel"
                required
                value={delivery.phone}
                onChange={(e) =>
                  setDelivery((d) => ({ ...d, phone: e.target.value }))
                }
                className="w-full max-w-md px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
          >
            Continue
          </button>
        </form>
      )}

      {/* Step 2: Order Review */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="border border-[var(--color-border)] rounded-sm p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold mb-4">
              {delivery.delivery_method === "collect" ? "Collection store" : "Delivery address"}
            </h2>
            {delivery.delivery_method === "collect" ? (
              <>
                {(() => {
                  const store = getStoreById(delivery.selected_store_id);
                  if (!store) return null;
                  return (
                    <>
                      <p className="text-sm text-[var(--color-ink)] font-medium">
                        {store.name}
                      </p>
                      <p className="text-sm text-[var(--color-muted)] mt-1">
                        {store.address}
                      </p>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">
                        Collect in Store — Free
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-accent)]">
                        Ready by {getEstimatedReadyDate()}
                      </p>
                    </>
                  );
                })()}
              </>
            ) : (
              <>
                <p className="text-sm text-[var(--color-ink)]">
                  {delivery.full_name}
                  <br />
                  {delivery.street}
                  {delivery.suburb && `, ${delivery.suburb}`}
                  <br />
                  {delivery.city}, {delivery.province} {delivery.postal_code}
                  <br />
                  {delivery.phone}
                  <br />
                  {delivery.email}
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {delivery.delivery_method === "express"
                    ? "Express (1–2 days)"
                    : "Standard (3–5 days)"}
                </p>
              </>
            )}
          </div>
          <div className="border border-[var(--color-border)] rounded-sm p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold mb-4">
              Order items
            </h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}:${item.size ?? ""}:${item.color ?? ""}`}
                  className="flex gap-4"
                >
                  <div className="relative w-16 h-16 flex-shrink-0 bg-[var(--color-border)] overflow-hidden">
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{item.name}</p>
                    {(item.size || item.color) && (
                      <p className="text-xs text-[var(--color-muted)]">
                        {[item.size, item.color].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <p className="text-sm text-[var(--color-accent)]">
                      {formatZAR(Number(item.price) * item.quantity)} (
                      {item.quantity} × {formatZAR(Number(item.price))})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-[var(--color-border)] rounded-sm p-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-muted)]">Subtotal</span>
              <span>{formatZAR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-muted)]">
                {delivery.delivery_method === "collect" ? "Collect in Store" : "Delivery"}
              </span>
              <span>
                {delivery.delivery_method === "collect" || shipping === 0 ? "Free" : formatZAR(shipping)}
              </span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t border-[var(--color-border)]">
              <span>Total</span>
              <span className="text-[var(--color-accent)]">
                {formatZAR(total)}
              </span>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-3 border border-[var(--color-border)] text-[var(--color-ink)] font-medium text-sm rounded-sm hover:bg-[var(--color-border)]/30"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleReviewNext}
              className="px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90"
            >
              Continue to Payment
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 3 && (
        <form onSubmit={handlePay} className="max-w-md space-y-6">
          <p className="text-sm text-[var(--color-muted)]">
            This is a simulation. No real payment will be processed.
          </p>
          <div>
            <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
              Card number
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(formatCardNumber(e.target.value))
              }
              className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                Expiry (MM/YY)
              </label>
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
                CVV
              </label>
              <input
                type="text"
                placeholder="123"
                value={cvv}
                onChange={(e) =>
                  setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--color-ink)] mb-1">
              Cardholder name
            </label>
            <input
              type="text"
              placeholder="Name on card"
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              className="w-full px-4 py-2.5 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-3 border border-[var(--color-border)] text-[var(--color-ink)] font-medium text-sm rounded-sm hover:bg-[var(--color-border)]/30"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={paying}
              className="flex-1 px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {paying ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--color-cream)] border-t-transparent" />
                  Processing…
                </>
              ) : (
                `Pay ${formatZAR(total)}`
              )}
            </button>
          </div>
        </form>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && orderNumber && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center text-green-600 text-3xl mb-6">
            ✓
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-ink)] mb-2">
            Order confirmed
          </h2>
          <p className="text-[var(--color-muted)] mb-6">
            Your order number is <strong className="text-[var(--color-ink)]">{orderNumber}</strong>
          </p>
          {delivery.delivery_method === "collect" && (() => {
            const store = getStoreById(delivery.selected_store_id);
            if (!store) return null;
            return (
              <div className="max-w-md mx-auto border border-[var(--color-border)] rounded-sm p-6 text-left mb-6">
                <h3 className="font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)] mb-2">
                  Collection store
                </h3>
                <p className="text-sm text-[var(--color-ink)] font-medium">{store.name}</p>
                <p className="text-sm text-[var(--color-muted)]">{store.address}</p>
                <p className="mt-3 text-sm text-[var(--color-ink)]">
                  Your order will be ready for collection in 2–3 business days.
                </p>
                <p className="text-sm text-[var(--color-muted)]">
                  You will receive an email and SMS when your order is ready.
                </p>
                <a
                  href={getMapsUrl(store)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block px-6 py-2.5 border border-[var(--color-ink)] text-[var(--color-ink)] font-medium text-sm rounded-sm hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)] transition-colors"
                >
                  Get Directions
                </a>
              </div>
            );
          })()}
          <div className="max-w-sm mx-auto border border-[var(--color-border)] rounded-sm p-6 text-left mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[var(--color-muted)]">Subtotal</span>
              <span>{formatZAR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[var(--color-muted)]">
                {delivery.delivery_method === "collect" ? "Collect in Store" : "Delivery"}
              </span>
              <span>{delivery.delivery_method === "collect" || shipping === 0 ? "Free" : formatZAR(shipping)}</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t border-[var(--color-border)]">
              <span>Total</span>
              <span className="text-[var(--color-accent)]">{formatZAR(total)}</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="px-8 py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity inline-block text-center"
            >
              Continue Shopping
            </Link>
            {user && (
              <Link
                href="/account"
                className="px-8 py-3 border border-[var(--color-ink)] text-[var(--color-ink)] font-medium text-sm tracking-wider uppercase rounded-sm hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)] transition-colors inline-block text-center"
              >
                View My Orders
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
