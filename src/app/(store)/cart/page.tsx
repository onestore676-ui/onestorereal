import Link from "next/link";
import { CartContent } from "./CartContent";

export default function CartPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">
        Cart
      </h1>
      <CartContent />
    </div>
  );
}
