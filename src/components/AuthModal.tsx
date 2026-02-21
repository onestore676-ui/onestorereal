"use client";

import { useState, useEffect } from "react";

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type Tab = "signin" | "register";

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="currentColor"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="currentColor"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="currentColor"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-[var(--color-ink)]/40 backdrop-blur-sm z-50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-[var(--color-cream)] rounded-sm w-full max-w-md p-8 shadow-xl pointer-events-auto border border-[var(--color-border)]"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <h2
            id="auth-modal-title"
            className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--color-ink)] text-center mb-6"
          >
            Come on in
          </h2>

          {/* Tabs */}
          <div className="flex border-b border-[var(--color-border)] mb-6">
            <button
              type="button"
              onClick={() => setActiveTab("signin")}
              className={`flex-1 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                activeTab === "signin"
                  ? "text-[var(--color-ink)] border-b-2 border-[var(--color-ink)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`flex-1 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                activeTab === "register"
                  ? "text-[var(--color-ink)] border-b-2 border-[var(--color-ink)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              I&apos;m New Here
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="space-y-4"
          >
            <div>
              <label htmlFor="auth-email" className="sr-only">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>
            <div>
              <label htmlFor="auth-password" className="sr-only">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-[var(--color-border)] rounded-sm bg-[var(--color-cream)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                  className="rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
                />
                <span className="text-sm text-[var(--color-ink)]">
                  Keep me signed in
                </span>
              </label>
              <a
                href="#"
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              >
                Forgot your password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[var(--color-ink)] text-[var(--color-cream)] font-medium text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
            >
              {activeTab === "signin" ? "Sign In" : "Register"}
            </button>
          </form>

          {/* OR divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[var(--color-border)]" />
            <span className="text-sm text-[var(--color-muted)]">OR</span>
            <div className="flex-1 h-px bg-[var(--color-border)]" />
          </div>

          {/* Social login */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3.5 border border-[var(--color-border)] rounded-sm text-[var(--color-ink)] hover:bg-[var(--color-border)]/30 transition-colors"
            >
              <GoogleIcon />
              <span className="text-sm font-medium">Continue with Google</span>
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3.5 border border-[var(--color-border)] rounded-sm text-[var(--color-ink)] hover:bg-[var(--color-border)]/30 transition-colors"
            >
              <AppleIcon />
              <span className="text-sm font-medium">Continue with Apple</span>
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3.5 border border-[var(--color-border)] rounded-sm text-[var(--color-ink)] hover:bg-[var(--color-border)]/30 transition-colors"
            >
              <FacebookIcon />
              <span className="text-sm font-medium">Continue with Facebook</span>
            </button>
          </div>

          {/* Register / Sign in link */}
          <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
            {activeTab === "signin" ? (
              <>
                New to OneStore?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className="text-[var(--color-ink)] hover:underline font-medium"
                >
                  Register.
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("signin")}
                  className="text-[var(--color-ink)] hover:underline font-medium"
                >
                  Sign In.
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </>
  );
}
