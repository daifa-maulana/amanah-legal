import { createBrowserClient } from '@supabase/ssr';

// Dipakai di komponen/script sisi client (mis. form kontak yang submit tanpa reload)
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY
  );
}
