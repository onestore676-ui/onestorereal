"use client";

export function FeedbackButton() {
  return (
    <button
      type="button"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 origin-right -rotate-90 translate-x-8 py-2 px-4 bg-[var(--color-border)] text-[var(--color-ink)] text-sm font-medium rounded-t hover:bg-[var(--color-accent)]/20 transition-colors"
    >
      Feedback
    </button>
  );
}
