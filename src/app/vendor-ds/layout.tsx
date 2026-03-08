"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const MOCK_PASSWORD = "vendor";
const AUTH_KEY = "onestore-vendor-auth";

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setAuthed(sessionStorage.getItem(AUTH_KEY) === "1");
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === MOCK_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  const handleSkip = () => {
    sessionStorage.setItem(AUTH_KEY, "1");
    setAuthed(true);
  };

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[var(--color-muted)]">Loading…</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <section className="max-w-sm mx-auto px-4 sm:px-6 py-24">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mb-1 text-center">
          Vendor Login
        </h1>
        <p className="text-[var(--color-muted)] text-sm text-center mb-8">
          Enter the vendor password to continue.
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-sm">
              Incorrect password. Hint: try &ldquo;vendor&rdquo;
            </div>
          )}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            autoFocus
            className="w-full px-4 py-3 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
          <button
            type="submit"
            className="w-full py-3 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={handleSkip}
            className="w-full py-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            Skip for now &rarr;
          </button>
        </form>
      </section>
    );
  }

  return (
    <>
      <header className="border-b border-[var(--color-border)] bg-[var(--color-cream)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href="/vendor-ds"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--color-ink)]"
          >
            Vendor DS
          </Link>
          <Link
            href="/"
            className="text-sm text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
          >
            &larr; Back to store
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </>
  );
}
