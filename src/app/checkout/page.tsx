import { CheckoutContent } from "./CheckoutContent";

export default function CheckoutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl text-[var(--color-ink)] mb-8">
        Checkout
      </h1>
      <CheckoutContent />
    </div>
  );
}
