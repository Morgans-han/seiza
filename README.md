# Seiza no Merch — Full Website Documentation

Website e-commerce & editorial skatewear independen buatan ulang untuk **Seiza no Merch** (berbasis di Banjarsari, Surakarta). Dibangun menggunakan arsitektur **Multi-page Static HTML5 + Tailwind CSS CDN + Vanilla JavaScript** yang ringan, cepat, responsif, dan tanpa ketergantungan server/backend rumit.

---

## 🗺️ Peta Halaman (Sitemap Lengkap)

| Halaman | Berkas | Deskripsi & Fitur Utama |
|:---|:---|:---|
| **Landing Page** | [index.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/index.html) | Beranda utama: Hero carousel 3 slide, Bento grid 4 kategori, Popular Products grid, Skate Zine editorial, Testimoni, Spotify embed *Seiza Sound System*, dan Instagram feed. |
| **Katalog Toko** | [shop.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/shop.html) | Halaman katalog lengkap: Sidebar filter kategori, filter brand, slider harga dinamis (Rp 200rb–1jt), sortir produk, pencarian instan, dan status *empty state*. |
| **Detail Produk** | [product-detail.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/product-detail.html) | Halaman produk dinamis (`?slug=...`): Galeri multi-foto, selector ukuran (S, M, L, XL, 30, 32), counter jumlah, order via WhatsApp otomatis, tab spesifikasi, dan produk terkait. |
| **Keranjang Penuh** | [cart.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/cart.html) | Halaman keranjang belanja: Tabel barang, ubah qty (+/-), hapus item, voucher diskon (`CHAOS25`), kalkulasi bebas ongkir, dan tombol checkout. |
| **Checkout & Bayar** | [checkout.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/checkout.html) | Formulir pengiriman (nama, nomor WA, alamat lengkap) + pilihan pembayaran (Transfer BCA, Mandiri, QRIS) → kirim pesan WhatsApp otomatis + modal sukses. |
| **Arsip Editorial** | [blog.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/blog.html) | Skate zine & editorial: Kartu *Featured Story*, filter kategori (*Skate Video, Vans Team, Street Clip, Fashion Culture, Local Guide*), pencarian, dan ajakan karya komunitas. |
| **Baca Artikel** | [blog-post.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/blog-post.html) | Pembaca artikel individual (`?slug=...`): Tipografi nyaman, estimasi waktu baca, tombol share ke WhatsApp / Twitter / Salin link, profil penulis, dan artikel terkait. |
| **Tentang Kami** | [about.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/about.html) | Profil brand: Manifesto *"Wear Your CHAOS"*, sejarah studio Banjarsari Surakarta & USH, 4 pilar nilai, dan kurasi brand dunia (Volcom, Quiksilver, Vans). |
| **Kontak Studio** | [contact.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/contact.html) | Saluran komunikasi: Hotline WhatsApp CS 24/7, email resmi USH, jam operasional, sematan peta Google Maps interaktif, dan formulir pesan otomatis ke WA/Email. |
| **FAQ & Panduan** | [faq.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/faq.html) | Pusat bantuan: Accordion tanya-jawab interaktif, panduan tabel ukuran (*size chart*) cm untuk outerwear dan baggy pants, kebijakan retur 30 hari. |

---

## 📂 Struktur Direktori Proyek

```
web dev/
├── index.html                    # Beranda Utama
├── shop.html                     # Katalog Produk Lengkap
├── product-detail.html           # Detail Produk Dinamis
├── cart.html                     # Keranjang Belanja Layar Penuh
├── checkout.html                 # Formulir Checkout ke WhatsApp
├── blog.html                     # Arsip Artikel & Skate Zine
├── blog-post.html                # Halaman Pembaca Artikel
├── about.html                    # Profil Brand & Manifesto
├── contact.html                  # Kontak, CS & Google Maps
├── faq.html                      # FAQ & Size Chart Ukuran
│
├── data/
│   ├── products.json             # Database 8 produk asli + varian ukuran
│   ├── categories.json           # Metadata kategori produk
│   └── articles.json             # Database artikel editorial & zine
│
├── js/
│   ├── cart.js                   # Modul Keranjang Belanja (localStorage)
│   ├── components.js             # Reusable Header, Footer, Drawer, Floating Buttons
│   ├── app.js                    # Utility global & helper fetch data
│   ├── products.js               # Logika filter & sortir shop.html
│   ├── product-detail.js         # Logika galeri & pemilih ukuran
│   ├── checkout.js               # Logika validasi checkout & WA generator
│   ├── blog.js                   # Logika filter zine & pencarian
│   └── blog-post.js              # Logika render artikel & share
│
├── download-assets.ps1           # Script PowerShell pengunduh gambar lokal
└── README.md                     # Dokumentasi Proyek Ini
```

---

## ⚡ Teknologi & Keunggulan

1. **Tanpa Backend Server Rumit:** Seluruh data produk dan artikel tersimpan dalam berkas JSON lokal terstruktur di folder `data/`.
2. **Sistem Keranjang Terpusat (`localStorage`):** Barang yang dimasukkan ke keranjang di halaman manapun akan tersimpan secara otomatis dan tersinkronisasi di semua halaman lainnya.
3. **Pemesanan WhatsApp Instan:** Setiap tombol order secara cerdas menyusun draf pesan lengkap (nama barang, ukuran, alamat kirim, total harga) dan membuka aplikasi WhatsApp pelanggan.
4. **Komponen Reusable (`js/components.js`):** Header, Cart Drawer, Footer, dan tombol floating di-render dari satu sumber modul sehingga jika ingin mengubah nomor WhatsApp atau menu, cukup edit satu berkas.
5. **Responsif & Mobile-Friendly:** Didesain menggunakan sistem grid Tailwind CSS modern yang nyaman dibuka di smartphone, tablet, maupun layar desktop lebar.

---

## 🚀 Panduan Menjalankan & Membuka

### Cara 1: Langsung Buka di Browser (Tanpa Instalasi)
Buka folder `web dev` di File Explorer, lalu klik dua kali pada file [index.html](file:///c:/Users/Lenovo/OneDrive/Documents/web%20dev/index.html).

### Cara 2: Menjalankan Local Web Server
Buka terminal PowerShell pada folder ini, lalu jalankan:
```powershell
python -m http.server 3000
```
Buka browser dan akses alamat `http://localhost:3000`.

### Cara 3: Mengunduh Seluruh Foto untuk Penggunaan Offline
Jalankan script otomatis berikut di PowerShell jika ingin semua foto tersimpan di komputer Anda tanpa bergantung pada hosting lama:
```powershell
powershell -ExecutionPolicy Bypass -File .\download-assets.ps1
```
