import type { APIRoute } from 'astro';

export const prerender = false;

export const PATCH: APIRoute = async ({ request, locals }) => {
  if (!locals.user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.id || !body?.status) {
    return new Response(JSON.stringify({ error: 'ID dan status wajib diisi.' }), { status: 400 });
  }

  const { error } = await locals.supabase
    .from('consultations')
    .update({ status: body.status })
    .eq('id', body.id);

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  if (!locals.user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const { id } = body;
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID wajib diisi.' }), { status: 400 });
  }

  const { data, error } = await locals.supabase
    .from('consultations')
    .delete()
    .eq('id', id)
    .select('id');

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  
  if (!data || data.length === 0) {
    return new Response(
      JSON.stringify({ error: 'Pesan tidak ditemukan atau Anda tidak memiliki akses untuk menghapusnya.' }),
      { status: 403 }
    );
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
};
