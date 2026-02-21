const PLACEHOLDER_PATTERNS = [
  "your-project-url",
  "your-anon-key",
  "your_supabase_url",
  "your_supabase_anon_key",
];

/** Returns true if Supabase env vars are present, non-empty, and not placeholder values */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return false;
  const urlLower = url.toLowerCase();
  const keyLower = key.toLowerCase();
  return !PLACEHOLDER_PATTERNS.some(
    (p) => urlLower.includes(p) || keyLower.includes(p)
  );
}
