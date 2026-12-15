import type { APIRoute } from 'astro';

export const prerender = false;

function isConnectivityError(message?: string | null) {
  if (!message) return false;

  const normalized = message.toLowerCase();
  return (
    normalized.includes('fetch failed') ||
    normalized.includes('network') ||
    normalized.includes('enotfound') ||
    normalized.includes('timed out') ||
    normalized.includes('dns') ||
    normalized.includes('socket') ||
    normalized.includes('failed to fetch')
  );
}

function isInvalidCredentialsError(message?: string | null) {
  if (!message) return false;

  const normalized = message.toLowerCase();
  return (
    normalized.includes('invalid login credentials') ||
    normalized.includes('email or password is invalid') ||
    normalized.includes('invalid_grant') ||
    normalized.includes('user not found') ||
    normalized.includes('invalid credentials')
  );
}

export const POST: APIRoute = async ({ request, locals }) => {
  const body = await request.json().catch(() => null);

  if (!body?.email || !body?.password) {
    return new Response(JSON.stringify({ error: 'Email dan password wajib diisi.' }), {
      status: 400,
    });
  }

  try {
    const { error } = await locals.supabase.auth.signInWithPassword({
      email: body.email,
      password: body.password,
    });

    if (error) {
      if (isConnectivityError(error.message)) {
        console.error('Admin login failed due to Supabase connectivity issue:', error.message);
        return new Response(
          JSON.stringify({
            error:
              'Tidak bisa terhubung ke layanan autentikasi Supabase. Periksa koneksi internet atau konfigurasi Supabase.',
          }),
          { status: 503 }
        );
      }

      if (isInvalidCredentialsError(error.message)) {
        return new Response(JSON.stringify({ error: 'Email atau password salah.' }), {
          status: 401,
        });
      }

      console.error('Admin login failed with Supabase error:', error.message);
      return new Response(
        JSON.stringify({
          error: 'Login gagal. Pastikan akun admin ada di project Supabase yang aktif dan kredensial yang Anda masukkan benar.',
        }),
        { status: 401 }
      );
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error('Unexpected admin login error:', error);
    return new Response(
      JSON.stringify({ error: 'Tidak bisa memproses login saat ini. Coba beberapa saat lagi.' }),
      { status: 503 }
    );
  }
};
