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
