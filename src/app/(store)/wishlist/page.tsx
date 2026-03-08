import { WishlistContent } from "./WishlistContent";

export default function WishlistPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-ink)]">
        Wishlist
      </h1>
      <WishlistContent />
    </div>
  );
}
