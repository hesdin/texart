# Texart

Storefront e-commerce untuk produk tekstil bermotif (Garis, Kotak-kotak, Grid), dibangun dengan Laravel, Inertia.js, dan Svelte.

> **Status:** tahap awal. Alur belanja di sisi frontend sudah berjalan, sedangkan backend toko (produk, order, pembayaran) belum dibuat.

## Fitur

- Beranda, katalog produk (`/shop`), dan halaman detail produk (`/shop/{slug}`)
- Kategori produk: Garis, Kotak-kotak, Grid
- Wishlist dan keranjang belanja (bag), disimpan di sisi klien
- Checkout dan halaman order success
- Halaman New In, Our Story, Journal (beserta detail artikel), dan Help
- Autentikasi (login, registrasi, verifikasi email, 2FA) dan pengaturan akun lewat Laravel Fortify
- Mode terang/gelap

## Tech Stack

| Bagian | Teknologi |
| --- | --- |
| Backend | PHP 8.3+, Laravel 13, Laravel Fortify |
| Frontend | Svelte 5, Inertia.js 3, TypeScript |
| Styling | Tailwind CSS 4 |
| Bundler | Vite 8, Laravel Wayfinder |
| Database | SQLite (default) |
| Testing | Pest |
| Kualitas kode | Pint, PHPStan, ESLint, Prettier, svelte-check |

## Persyaratan

- PHP 8.3 atau lebih baru
- Composer
- Node.js dan npm

## Instalasi

```bash
git clone https://github.com/hesdin/texart.git
cd texart
composer setup
```

`composer setup` akan menginstal dependensi PHP dan JS, menyalin `.env.example` ke `.env`, membuat app key, menjalankan migrasi, lalu membangun aset frontend.

## Menjalankan

```bash
composer dev
```

Aplikasi berjalan di `http://localhost:8000` (server Laravel dan Vite dev server berjalan bersamaan).

## Perintah Berguna

```bash
php artisan test          # jalankan test (Pest)
npm run lint:check        # cek ESLint
npm run format:check      # cek Prettier
npm run types:check       # cek tipe Svelte/TypeScript
vendor/bin/pint --test    # cek gaya kode PHP
```

## Struktur Singkat

```text
app/                       Controller dan model Laravel
routes/web.php             Route halaman toko
resources/js/pages/Shop/   Halaman toko (Svelte)
resources/js/lib/          Katalog, keranjang, wishlist, dan helper
tests/Feature/             Test alur belanja, wishlist, dan autentikasi
```

## Rencana Pengembangan

- Model dan tabel untuk produk, order, dan item order
- Memindahkan data katalog dari `resources/js/lib/catalog.ts` ke database
- Integrasi pembayaran
- Panel admin untuk mengelola produk dan pesanan

## Lisensi

Belum ditentukan. Tambahkan file `LICENSE` sebelum memakai kode ini di luar proyek ini.
