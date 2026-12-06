// Optional accounts (Supabase). Off unless VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set
// at build time; schema in supabase/schema.sql. Guests always play fully.
export const accountsEnabled = (): boolean => Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
