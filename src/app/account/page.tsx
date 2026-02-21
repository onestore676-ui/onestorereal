import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-semibold text-black mb-4">Account</h1>
      <p className="text-neutral-600">Sign in and account management coming soon.</p>
      <Link href="/" className="mt-4 inline-block text-sm text-black hover:underline">
        ← Back to home
      </Link>
    </div>
  );
}
