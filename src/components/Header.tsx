"use client";

import Link from "next/link";
import { useState } from "react";
import { CartLink } from "./CartLink";
import { AuthModal } from "./AuthModal";

const navLinks = [
  { label: "Women", href: "/shop?category=Women" },
  { label: "Men", href: "/shop?category=Men" },
  { label: "Kids", href: "/shop?category=Kids" },
  { label: "Beauty", href: "/shop?category=Beauty" },
];

function FlagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <header className="bg-[var(--color-cream)] border-b border-[var(--color-border)] sticky top-0 z-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center gap-6">
          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Center logo */}
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-ink)] shrink-0"
          >
            OneStore
          </Link>

          {/* Right: flag, account, wishlist, search, cart */}
          <div className="flex items-center gap-4 flex-1 justify-end">
            <button
              type="button"
              aria-label="Region"
              className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
            >
              <FlagIcon />
            </button>
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              aria-label="Account"
              className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
            >
              <UserIcon />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
            >
              <HeartIcon />
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              className="text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
            >
              <SearchIcon />
            </button>
            <CartLink />
          </div>
        </div>

        {/* Search bar - drops below nav on the right */}
        {searchOpen && (
          <div className="absolute right-4 sm:right-6 top-full py-4 w-72 sm:w-96">
            <div className="flex items-center border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] px-4 py-3 shadow-sm">
              <input
                type="search"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--color-muted)] text-[var(--color-ink)]"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-[var(--color-ink)] ml-2 hover:text-[var(--color-accent)]"
              >
                <SearchIcon />
              </button>
            </div>
          </div>
        )}
      </div>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
