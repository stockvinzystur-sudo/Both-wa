# Bot WA

Bot WhatsApp aman berbasis **WhatsApp Cloud API resmi Meta** (bukan library tidak resmi, jadi risiko blokir jauh lebih kecil).

## Fitur awal
- Webhook `GET /webhook` untuk verifikasi Meta
- Webhook `POST /webhook` dengan verifikasi tanda tangan `X-Hub-Signature-256`
- Balas otomatis pesan teks sederhana (`halo`, `help`)
- Dashboard status aman di `GET /` (tanpa data sensitif)
- Kredensial hanya dari environment variable, tidak pernah di-commit

## Cara jalan
1. Salin `.env.example` menjadi `.env`, isi dari dashboard Meta for Developers
2. `npm install`
3. `npm start`
4. Daftarkan URL webhook publikmu (mis. via deploy / tunnel HTTPS) di Meta

## Keamanan
- Jangan commit `.env`
- Ganti `VERIFY_TOKEN` dengan string acak panjang
- `APP_SECRET` wajib agar verifikasi tanda tangan aktif

## Deploy ke Vercel
Repo ini sudah siap deploy ke Vercel (ada `vercel.json` dan `api/index.js`).

Environment variable yang wajib diisi di Vercel (Project Settings > Environment Variables):
- `VERIFY_TOKEN` — string acak panjang buatanmu sendiri
- `WHATSAPP_TOKEN` — dari Meta for Developers
- `PHONE_NUMBER_ID` — dari Meta for Developers
- `APP_SECRET` — dari Meta for Developers

Setelah deploy, daftarkan `https://<domain-vercel-mu>/webhook` sebagai Callback URL di Meta, dengan Verify Token yang sama.
