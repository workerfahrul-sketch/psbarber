# Piston Barbershop — Landing Page

Landing page statis untuk Piston Barbershop, dibangun dengan Nuxt 4 + Tailwind CSS v4.

## Setup

```bash
npm install
npm run dev       # development di http://localhost:3000
npm run build     # build production (SSR/Nitro server)
npm run preview   # preview hasil build
```

## 📁 Struktur Data (tanpa backend)

Semua konten dikelola lewat file di `data/`, jadi bisa diubah tanpa sentuh komponen sama sekali:

| File | Isi |
|---|---|
| `data/site.config.ts` | Nama brand, WhatsApp, email, alamat, menu navbar/drawer |
| `data/hero.data.ts` | Konten Hero Section |
| `data/stats.data.ts` | Statistik (pelanggan, capster, cabang, tahun berdiri) |
| `data/advantages.data.ts` | Section Keunggulan |
| `data/services.data.ts` | Daftar layanan |
| `data/pricelist.data.ts` | Daftar harga per kategori |
| `data/capsters.data.ts` | Daftar capster |
| `data/portfolio.data.ts` | Galeri portofolio |
| `data/testimonials.data.ts` | Testimoni pelanggan |
| `data/branches.data.ts` | Daftar cabang |

## 🖼️ Gambar yang perlu ditambahkan

Semua path gambar di data sudah disiapkan, tinggal taruh file aslinya di `public/` sesuai path berikut.
Selama file belum ada, `AppImage.vue` otomatis menampilkan placeholder rapi
**"404 — Gambar Tidak Ditemukan"** alih-alih ikon broken image yang jelek:

```
public/images/hero/hero-barber.jpg
public/images/about/about-barbershop.jpg
public/images/capster/{andi-pratama, rizky-maulana, bayu-saputra, dimas-ariyanto}.jpg
public/images/portfolio/{fade-classic-1, pompadour-1, undercut-1, coloring-1, fade-classic-2, shaving-1, pompadour-2, undercut-2}.jpg
public/images/testimonials/{agus-setiawan, budi-hartono, candra-wijaya, dedi-kurniawan}.jpg
public/images/branches/{jepara-kota, tahunan, kudus}.jpg
public/og-image.jpg   (1200x630, untuk Open Graph / share preview)
```

## ✅ Yang sudah dikerjakan

- Semua 12 section landing page lengkap (Hero → Footer)
- Navbar sticky + smooth scroll + drawer mobile
- Booking WhatsApp per capster, per cabang, dan per section
- Galeri portofolio dengan filter kategori + lightbox
- Fallback gambar profesional saat gambar tidak ditemukan
- Halaman 404 custom (`error.vue`) sesuai tema
- SEO lengkap: Meta Title/Description, Open Graph, Twitter Card, JSON-LD (schema.org HairSalon), sitemap.xml, robots.txt
- Lazy hydration untuk section below-the-fold (performa)
- Struktur data terpisah dari komponen (mudah dikelola non-developer)

## ⚠️ Sebelum deploy

1. Tambahkan gambar asli sesuai daftar di atas.
2. Ganti nomor WhatsApp, alamat, dan domain di `data/site.config.ts` dan `nuxt.config.ts` (`site.url`) sesuai data asli.
3. Ganti isi JSON-LD di `pages/index.vue` bila alamat/koordinat berubah.
