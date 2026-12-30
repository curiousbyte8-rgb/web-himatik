# Panduan Deploy Website HIMATIK STMIK BMP

Panduan ini mencakup langkah persiapan produksi, deployment ke server (VPS Ubuntu atau Docker/PaaS), pengisian data awal, dan pemeriksaan keamanan pasca-deploy.

---

## 1. Prasyarat Lingkungan Produksi

- **Node.js** versi `20+` (disarankan LTS atau `22+`; proyek dikembangkan dengan Node `26.13.1` dan `npm 11.20.0`).
- **Database PostgreSQL** (misalnya **Supabase** menggunakan URI **Session pooler** port `5432`, atau PostgreSQL mandiri).
- **Domain + HTTPS** (misalnya `himatik.stmikbmp.ac.id` atau subdomain resmi himpunan).

> [!IMPORTANT]
> **Penyimpanan Media (`media/` vs Supabase Storage S3)**  
> Proyek ini sudah mendukung dua mode penyimpanan otomatis di `src/payload.config.ts`:  
> - **Mode Vercel / Serverless (Gratis):** Isi variabel `S3_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, dan `S3_PUBLIC_URL` menggunakan **Supabase Storage** agar semua foto unggahan admin tersimpan permanen di cloud.  
> - **Mode VPS / Disk Lokal:** Kosongkan variabel `S3_*`, maka foto otomatis disimpan di folder lokal `media/` (`staticDir: 'media'`). Pastikan folder `media/` di-backup berkala.

---

## Opsi Deploy 100% Gratis: Vercel + Supabase Storage (Tanpa Sewa VPS)

Cocok jika Anda ingin langsung online gratis dengan alamat `https://...vercel.app` dan langsung bisa didaftarkan ke Google Search Console.

### Langkah A — Siapkan Bucket & S3 Access Key di Supabase
1. Buka dashboard project Supabase Anda → masuk ke menu **Storage** → klik **New bucket**.
2. Isi **Name**: `media`, centang **Public bucket**, lalu klik **Create bucket**.
3. Buka **Project Settings** → **Storage** → gulir ke bagian **S3 Access Keys** → klik **New access key** (catat **Access Key ID** dan **Secret Access Key**).
4. Pada bagian atas halaman yang sama, catat **Endpoint URL** (bentuknya `https://<PROJECT_REF>.storage.supabase.co/storage/v1/s3`) dan **Region** (mis. `ap-southeast-1`).

### Langkah B — Push Kode ke GitHub
Pastikan file `.env` tidak ikut ter-commit (`.gitignore` sudah mengecualikannya):
```bash
git init
git add .
git commit -m "Website HIMATIK STMIK BMP"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/web-himatik.git
git push -u origin main
```

### Langkah C — Deploy ke Vercel
1. Daftar / login di `https://vercel.com` menggunakan akun GitHub Anda → klik **Add New...** → **Project**.
2. Pilih repository `web-himatik` lalu klik **Import**.
3. Di bagian **Environment Variables**, tambahkan variabel berikut:
   - `DATABASE_URI` = URI **Session pooler** Supabase Anda (port `5432`)
   - `PAYLOAD_SECRET` = kunci acak minimal 32 karakter
   - `NEXT_PUBLIC_SITE_URL` = `https://NAMA-PROJECT-ANDA.vercel.app` *(sesuaikan setelah domain Vercel jadi, lalu Redeploy)*
   - `CONTACT_RATE_LIMIT_SALT` = salt acak bebas
   - `S3_BUCKET` = `media`
   - `S3_REGION` = `ap-southeast-1`
   - `S3_ENDPOINT` = `https://<PROJECT_REF>.storage.supabase.co/storage/v1/s3`
   - `S3_ACCESS_KEY_ID` = Access Key ID dari Langkah A
   - `S3_SECRET_ACCESS_KEY` = Secret Access Key dari Langkah A
   - `S3_PUBLIC_URL` = `https://<PROJECT_REF>.supabase.co/storage/v1/object/public/media`
4. Klik **Deploy** dan tunggu proses build selesai.
5. *(Disarankan untuk performa cepat)* Di dashboard project Vercel → **Settings** → **Functions** → atur **Function Region** ke **Singapore (`sin1`)** agar sejajar dengan database Supabase Anda, lalu **Redeploy** sekali lagi.
6. Jika suatu saat Anda sudah mendapatkan subdomain kampus (mis. `himatik.binamulia.ac.id`), tinggal tambahkan di **Settings → Domains** pada project Vercel yang sama dan perbarui `NEXT_PUBLIC_SITE_URL`.

---

## 2. Konfigurasi Variabel Rahasia (`.env`)

Jangan pernah menyimpan `.env` ke repository Git. Di server produksi, buat file `.env` berdasarkan `.env.example` dengan nilai produksi yang kuat:

```env
# URI PostgreSQL produksi (untuk Supabase, gunakan Session Pooler port 5432)
DATABASE_URI=postgresql://USER:PASSWORD@HOST:5432/NAMA_DB

# Kunci acak minimal 32 karakter (buat baru khusus produksi, berbeda dengan lokal)
PAYLOAD_SECRET=GANTI_DENGAN_KUNCI_ACAK_MINIMAL_32_KARAKTER

# URL HTTPS publik resmi
NEXT_PUBLIC_SITE_URL=https://domain-himatik-anda.ac.id

# Salt acak khusus hashing IP anti-spam form kontak
CONTACT_RATE_LIMIT_SALT=GANTI_DENGAN_SALT_ACAK_PRODUKSI
```

Cara membuat string acak aman (di PowerShell atau Linux bash):
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 3. Persiapan Migrasi & Build Produksi

Lakukan pengecekan lokal sebelum mengirim kode ke server:

1. Pastikan tipe dan build bersih:
   ```bash
   npm run typecheck
   npm run build
   ```
2. *(Disarankan untuk produksi)* Buat dan jalankan migrasi skema PostgreSQL agar perubahan struktur tabel terkontrol:
   ```bash
   npx payload migrate:create
   npm run db:migrate
   ```
   *(Catatan: Pada mode development `npm run dev`, Payload CMS melakukan sinkronisasi skema otomatis, sedangkan pada server produksi `npm run start`, jalankan `npm run db:migrate` sebelum aplikasi dijalankan.)*

---

## 4. Opsi Deploy 1: VPS Ubuntu + PM2 + Nginx + HTTPS *(Direkomendasikan)*

Cocok untuk server kampus atau VPS Linux agar aplikasi Next.js + Payload CMS dan folder upload `media/` berjalan stabil dalam satu server.

### Langkah A — Siapkan Server
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx certbot python3-certbot-nginx git
sudo npm install -g pm2
```

### Langkah B — Clone Proyek, Pasang `.env`, dan Build
```bash
cd /var/www
sudo mkdir -p himatik && sudo chown -R $USER:$USER himatik
git clone <URL_REPO_ANDA> /var/www/himatik
cd /var/www/himatik

cp .env.example .env
nano .env   # Isi DATABASE_URI, PAYLOAD_SECRET, NEXT_PUBLIC_SITE_URL, CONTACT_RATE_LIMIT_SALT

npm ci
npm run db:migrate
npm run build
```

### Langkah C — Jalankan Aplikasi dengan PM2
```bash
pm2 start npm --name "web-himatik" -- start
pm2 save
pm2 startup
```
*(Aplikasi berjalan di `http://127.0.0.1:3000`.)*

### Langkah D — Konfigurasi Nginx & SSL HTTPS
Buat file `/etc/nginx/sites-available/himatik`:

```nginx
server {
    listen 80;
    server_name domain-himatik-anda.ac.id;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Aktifkan Nginx dan pasang sertifikat SSL gratis dari Let's Encrypt:
```bash
sudo ln -s /etc/nginx/sites-available/himatik /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d domain-himatik-anda.ac.id
```

> [!TIP]
> Header `X-Forwarded-For` dan `X-Real-IP` di Nginx wajib diteruskan agar pembatasan anti-spam (`src/app/api/kontak/route.ts`) membaca IP pengirim yang sebenarnya, bukan IP localhost server.

---

## 5. Opsi Deploy 2: PaaS (Railway / Render / Coolify)

Jika tidak mengelola VPS secara manual:
1. Hubungkan repository Git ke layanan PaaS pilihan Anda.
2. Atur **Environment Variables** (`DATABASE_URI`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`, `CONTACT_RATE_LIMIT_SALT`).
3. Tambahkan **Persistent Volume** yang di-mount ke direktori `/app/media` (atau `<project-root>/media`) agar foto yang diunggah lewat panel admin tetap aman saat redeploy.
4. Atur perintah:
   - **Build Command:** `npm ci && npm run build`
   - **Pre-deploy / Start Command:** `npm run db:migrate && npm run start`

---

## 6. Pengisian Data Awal Setelah Deploy

1. Buka `https://domain-himatik-anda.ac.id/admin`.
2. **Buat Akun Superadmin Pertama:** Isi nama, email, dan password yang kuat. Akun pertama otomatis berstatus **Superadmin**.
3. Lengkapi seluruh data di **Globals → Profil Himpunan** (ganti semua teks `[ISI DI SINI]` dengan data resmi: nama himpunan, nama kampus, tagline, visi, misi, sejarah, makna logo, alamat, email, telepon, dan media sosial).
4. Buat **Periode Kepengurusan** aktif, lalu isi **Divisi** dan **Pengurus**.
5. Tambahkan **Kegiatan**, **Berita** (ubah status ke **Terbit** agar tampil di publik), dan album **Galeri**.
6. Tambahkan akun admin tambahan dengan peran **Editor** jika ada tim humas/kominfo yang bertugas memperbarui berita dan kegiatan.

---

## 7. Checklist Keamanan & Verifikasi Pasca-Deploy

Pastikan poin berikut diuji langsung setelah website online:

- [ ] **HTTPS aktif** (`https://...`) dan HTTP otomatis redirect ke HTTPS.
- [ ] **File `.env` tidak dapat diakses publik** dan tidak masuk ke Git.
- [ ] **Pesan masuk tertutup untuk publik:** Mengakses `/api/pesan-masuk` tanpa login admin harus menghasilkan penolakan (`401`/`403` atau hasil kosong sesuai aturan akses `isAdmin`).
- [ ] **Berita draf terlindungi:** Berita dengan status `draf` tidak muncul di `/berita` maupun `/api/berita` bagi pengunjung biasa.
- [ ] **Hak akses Editor vs Superadmin:** Login sebagai akun `editor` dan pastikan editor **tidak bisa** mengubah `peran`, `aktif`, membuat/menghapus `users`, atau menghapus `pesan-masuk`.
- [ ] **Form kontak & anti-spam berfungsi:** Kirim pesan uji lewat `/kontak` → pastikan tersimpan di menu **Pesan Masuk** di `/admin`, dan pastikan pengiriman berulang lebih dari 5 kali dalam 15 menit dari IP yang sama ditolak (`429`).
- [ ] **Tampilan seluler:** Cek menu navigasi, tombol `Enter`, galeri lightbox, dan animasi latar pada layar HP.
- [ ] **Backup rutin:** Aktifkan backup otomatis database PostgreSQL (Supabase/pg_dump) serta backup folder `media/` secara berkala.

---

## 8. Agar Website Muncul di Google Search (SEO)

1. Pastikan `NEXT_PUBLIC_SITE_URL` di `.env` server diisi domain HTTPS resmi Anda (misalnya `https://himatik.stmikbmp.ac.id`) sebelum menjalankan `npm run build`.
2. Pastikan URL berikut dapat diakses:
   - `https://domain-himatik-anda.ac.id/robots.txt` (otomatis dari `src/app/robots.ts`, memblokir indeks `/admin` dan `/api`)
   - `https://domain-himatik-anda.ac.id/sitemap.xml` (otomatis dari `src/app/sitemap.ts`, memuat semua halaman publik beserta artikel berita terbit, kegiatan, dan galeri)
3. Buka **Google Search Console** (`https://search.google.com/search-console`), tambahkan domain Anda, lakukan verifikasi DNS/HTML, lalu kirimkan `sitemap.xml` pada menu **Sitemaps**.
