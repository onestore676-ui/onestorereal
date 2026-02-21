import Link from "next/link";

export default function WishlistPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-semibold text-black mb-4">Wishlist</h1>
      <p className="text-neutral-600">Your saved items will appear here.</p>
      <Link href="/shop" className="mt-4 inline-block text-sm text-black hover:underline">
        Browse shop
      </Link>
    </div>
  );
}
