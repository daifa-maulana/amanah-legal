import { createServerClient, type CookieOptionsWithName } from '@supabase/ssr';
import type { AstroCookies } from 'astro';

const COOKIE_OPTIONS: CookieOptionsWithName = {
  path: '/',
  httpOnly: true,
  sameSite: 'lax',
  secure: import.meta.env.PROD,
};

// Dipakai di server: .astro pages, middleware, dan API routes (src/pages/api/*)
// Membaca & menulis session lewat cookie, supaya login admin bertahan antar request.
export function createSupabaseServerClient(cookies: AstroCookies, headers: Headers) {
  return createServerClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
    {
      cookieOptions: COOKIE_OPTIONS,
      cookies: {
        getAll() {
          const cookieHeader = headers.get('cookie') ?? '';
          return cookieHeader.split(';').filter(Boolean).map((pair) => {
            const [name, ...rest] = pair.trim().split('=');
            return { name, value: decodeURIComponent(rest.join('=')) };
          });
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookies.set(name, value, { ...COOKIE_OPTIONS, ...options });
          });
        },
      },
    }
  );
}
