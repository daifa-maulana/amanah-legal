# Amanah Legal Partners — Website

Dibangun dengan Astro (SSR) + Supabase + Tailwind CSS.

## Menjalankan di Komputer Sendiri

1. Install dependencies:
   ```
   npm install
   ```
2. Copy `.env.example` jadi `.env`, lalu isi dengan kredensial Supabase kamu
   (Project Settings -> API di dashboard Supabase):
   ```
   PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   PUBLIC_SUPABASE_ANON_KEY=isi_publishable_key_kamu
   ```
3. Jalankan mode development:
   ```
   npm run dev
   ```
   Buka `http://localhost:4321`

## Struktur Halaman

- `/` , `/tentang`, `/layanan`, `/tim`, `/artikel`, `/kontak` — halaman publik
- `/admin/login` — login admin
- `/admin/dashboard`, `/admin/tim`, `/admin/artikel`, `/admin/konsultasi` — panel admin (butuh login)

Halaman `/admin/*` otomatis terlindungi lewat `src/middleware.ts` — kalau belum login,
otomatis dilempar ke halaman login.

## Deploy ke Vercel

1. Push project ini ke GitHub
2. Buka [vercel.com](https://vercel.com) -> **Add New Project** -> pilih repo GitHub kamu
3. Sebelum deploy, buka bagian **Environment Variables**, tambahkan:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_ANON_KEY`
   (nilainya sama seperti isi file `.env`)
4. Klik **Deploy**

Vercel akan otomatis mendeteksi framework Astro dan menjalankan `npm run build`.

## Struktur Database

Lihat file `setup-database.sql` (di luar folder ini) untuk skema tabel `team_members`,
`articles`, dan `consultations`, lengkap dengan aturan Row Level Security.
