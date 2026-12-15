import { defineMiddleware } from 'astro:middleware';
import { createSupabaseServerClient } from './lib/supabase-server';

export const onRequest = defineMiddleware(async (context, next) => {
  const { cookies, request, url, redirect } = context;
  const supabase = createSupabaseServerClient(cookies, request.headers);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  context.locals.supabase = supabase;
  context.locals.user = user;

  const isAdminRoute = url.pathname.startsWith('/admin');
  const isLoginPage = url.pathname === '/admin/login';

  // Belum login & mau akses halaman admin -> lempar ke login
  if (isAdminRoute && !isLoginPage && !user) {
    return redirect('/admin/login');
  }

  // Sudah login & mau buka halaman login -> lempar ke dashboard
  if (isLoginPage && user) {
    return redirect('/admin/dashboard');
  }

  return next();
});
