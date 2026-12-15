import type { APIRoute } from 'astro';

export const prerender = false;

function requireAuth(locals: App.Locals) {
  return !!locals.user;
}

export const POST: APIRoute = async ({ request, locals }) => {
  if (!requireAuth(locals)) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.nama || !body?.jabatan) {
    return new Response(JSON.stringify({ error: 'Nama dan jabatan wajib diisi.' }), { status: 400 });
  }

  const { error } = await locals.supabase.from('team_members').insert({
    nama: body.nama,
    jabatan: body.jabatan,
    spesialisasi: body.spesialisasi || null,
    pendidikan: body.pendidikan || null,
    no_izin_advokat: body.no_izin_advokat || null,
    foto_url: body.foto_url || null,
  });

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  if (!requireAuth(locals)) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.id) return new Response(JSON.stringify({ error: 'ID wajib diisi.' }), { status: 400 });

  const { error } = await locals.supabase.from('team_members').delete().eq('id', body.id);
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};
