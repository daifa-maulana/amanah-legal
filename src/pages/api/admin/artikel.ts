import type { APIRoute } from 'astro';

export const prerender = false;

function requireAuth(locals: App.Locals) {
  return !!locals.user;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export const POST: APIRoute = async ({ request, locals }) => {
  if (!requireAuth(locals)) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.judul || !body?.konten) {
    return new Response(JSON.stringify({ error: 'Judul dan konten wajib diisi.' }), { status: 400 });
  }

  const { error } = await locals.supabase.from('articles').insert({
    judul: body.judul,
    slug: slugify(body.judul),
    ringkasan: body.ringkasan || null,
    konten: body.konten,
    status: body.status === 'published' ? 'published' : 'draft',
  });

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};

export const PATCH: APIRoute = async ({ request, locals }) => {
  if (!requireAuth(locals)) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.id || !body?.status) {
    return new Response(JSON.stringify({ error: 'ID dan status wajib diisi.' }), { status: 400 });
  }

  const { error } = await locals.supabase
    .from('articles')
    .update({ status: body.status, updated_at: new Date().toISOString() })
    .eq('id', body.id);

  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  if (!requireAuth(locals)) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body?.id) return new Response(JSON.stringify({ error: 'ID wajib diisi.' }), { status: 400 });

  const { error } = await locals.supabase.from('articles').delete().eq('id', body.id);
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};
