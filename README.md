# Website Resmi HIMATIK STMIK BMP

Aplikasi web organisasi **HIMATIK (Himpunan Mahasiswa Teknik Informatika) STMIK BMP** yang dibangun dengan Next.js (App Router), TypeScript, Tailwind CSS, Payload CMS, dan PostgreSQL. Seluruh konten publik dan profil organisasi dikelola langsung dari database melalui Panel Admin.

## Struktur Rute Utama

- **Halaman Publik**
  - `/` — Beranda (Hero dengan *Binary Gear Orbit & Enter-Pulse*, *Interactive Neural-Circuit*, statistik, kegiatan, berita terbit, galeri)
  - `/tentang` — Visi, misi, sejarah, dan makna logo
  - `/pengurus` — Daftar pengurus per periode kepengurusan & divisi
  - `/kegiatan` & `/kegiatan/[slug]` — Daftar & detail kegiatan dengan filter status
  - `/berita` & `/berita/[slug]` — Daftar & detail berita berstatus `terbit`
  - `/galeri` & `/galeri/[slug]` — Album foto & pratinjau lightbox
  - `/kontak` — Informasi sekretariat dan form kirim pesan (dilindungi validasi Zod, honeypot, timer pengisian, dan rate limit per hash IP)
- **Panel Admin**
  - `/admin` — Login dan manajemen data untuk peran `superadmin` dan `editor`
- **API**
  - `/api/kontak` — Endpoint pengiriman pesan masuk publik
  - `/api/[...slug]` & `/api/graphql` — Endpoint REST & GraphQL Payload CMS dengan pembatasan hak akses

## Perintah Penting

```bash
npm run dev             # Menjalankan server pengembangan lokal
npm run typecheck       # Memeriksa tipe TypeScript
npm run build           # Membangun aplikasi produksi
npm run start           # Menjalankan hasil build produksi
npm run generate:types  # Memperbarui src/payload-types.ts dari skema Payload
npm run db:migrate      # Menjalankan migrasi database Payload
```

Untuk panduan lengkap persiapan produksi dan deployment ke server, lihat [DEPLOY.md](./DEPLOY.md).
