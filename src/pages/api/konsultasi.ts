import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json().catch(() => null);
    
    if (!body) {
      return new Response(JSON.stringify({ error: 'Data tidak valid.' }), { status: 400 });
    }

    const { nama, email, telepon, topik, pesan } = body;

    if (!nama || !email || !pesan) {
      return new Response(
        JSON.stringify({ error: 'Nama Lengkap, Email, dan Pesan wajib diisi.' }),
        { status: 400 }
      );
    }

    const { data, error } = await locals.supabase
      .from('consultations')
      .insert({
        nama,
        email,
        telepon: telepon || null,
        topik: topik || null,
        pesan,
        status: 'baru',
      })
      .select();

    if (error) {
      console.error('Error inserting consultation:', error);
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true, data }), { status: 201 });
  } catch (err) {
    console.error('Unexpected error in /api/konsultasi:', err);
    return new Response(
      JSON.stringify({ error: 'Terjadi kesalahan internal server.' }),
      { status: 500 }
    );
  }
};
