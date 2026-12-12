-- The FastAPI backend uses the Supabase service role after it has verified
-- the Clerk JWT itself. Grant that role access to the application data tables.
-- RLS remains enabled for browser-facing roles; service_role bypasses RLS.

GRANT USAGE ON SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE
  ON TABLE public.profiles,
           public.brands,
           public.brand_kits,
           public.provider_keys,
           public.generations
  TO service_role;
