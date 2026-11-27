# Takashi Mura (高志村) — 2.5D Interactive Yatai Ramen Builder

> **Live Portfolio Demo:** [https://takashi-mura-ramen.vercel.app](https://takashi-mura-ramen.vercel.app)

Aplikasi *storefront* interaktif **2.5D Top-Down "Build Your Own Ramen"** untuk **Takashi Mura (高志村)** — konsep kedai ramen bergaya *Tokyo Yatai* (*100% No Pork, No Lard · Halal-Friendly*) yang memadukan pengalaman visual *tactile* 60-FPS dengan alur pemesanan langsung (*Direct-to-WhatsApp Commerce*).

---

## Ringkasan Nilai Bisnis & Ekonomis (Untuk Pemilik Bisnis & Stakeholder)

### 1. Mengapa Interactive Builder Mengungguli Menu PDF / Katalog Statis?
Pada bisnis kuliner (*F&B*), keputusan pembelian sangat dipengaruhi oleh rangsangan visual dan rasa kepemilikan (*endowment effect*). Saat pelanggan meracik sendiri kuah, jenis mie, dan tata letak *topping* di dalam mangkuk secara visual:
- **Peningkatan *Average Order Value* (AOV):** Pelanggan terdorong menambahkan *topping* ekstra (*Aburi Chicken Chashu*, *Ajitama Egg*, *Crispy Nori*, *Narutomaki & Negi*) karena melihat langsung porsi ramennya menjadi semakin menggugah selera, didukung tombol pintas **"Racikan Favorit Chef" (Paket Rp65.000)** sebagai *price anchor* strategis dari harga dasar **Rp36.000** (*1 Kuah + 1 Mie*).
- **Transparansi Harga *Real-Time*:** Kertas struk termal 2.5D di sisi kanan menghitung setiap komponen secara instan tanpa kejutan biaya di akhir, menurunkan tingkat pembatalan pesanan (*cart abandonment*).

### 2. Efisiensi Biaya Operasional (*Zero Backend & Zero Platform Commission*)
Arsitektur aplikasi ini dirancang agar ramah terhadap margin keuntungan UMKM maupun jaringan kedai kuliner modern:
- **Rp0 Biaya Server Bulanan (*Pure Client-Side Architecture*):** Seluruh interaksi, validasi pesanan, dan kalkulasi berjalan di perangkat pengguna dan di-hosting pada *Edge CDN* statis (seperti Vercel) tanpa biaya database atau pemeliharaan server backend.
- **0% Komisi Aplikasi Pihak Ketiga:** Pesanan diteruskan langsung ke kasir/admin kedai melalui **WhatsApp Handoff terstruktur**, menghindarkan potongan komisi platform *food delivery* (umumnya 20%–30% per transaksi).
- **Minim Kesalahan Pencatatan Kasir:** Pesan WhatsApp yang dikirim pelanggan sudah terformat rapi mencakup pilihan Kuah, Mie, rincian kuantitas Topping, Level Pedas, Tipe Pesanan (*Dine-In / Takeaway / Delivery*), hingga Total Estimasi.

---

## Arsitektur & Detail Teknis (Untuk Software Engineer & Tech Reviewer)

### Tech Stack Utama
| Lapisan | Teknologi | Peran Teknis |
| :--- | :--- | :--- |
| **Core Framework** | React 19 + TypeScript 5.7 | State komponen modular & *strict static typing* untuk katalog menu dan status mangkuk |
| **Build Tool** | Vite 6 | *Lightning-fast HMR* dan optimasi *code/asset bundling* produksi |
| **Styling & Design System** | Tailwind CSS v4 (`@tailwindcss/vite`) | Desain token warna *Tokyo Yatai*, tekstur kertas struk termal bergerigi (*sawtooth*), dan tata letak responsif 3-panel |
| **Physics & Motion** | Framer Motion 12 | *Pointer drag-and-drop* 60-FPS, *spring snap-back*, rotasi pegas mangkuk saat bahan dijatuhkan, dan transisi *cross-fade* |
| **Iconography & Vector** | Custom Precision SVG + Lucide React | Replikasi vektor ortografis stempel *Bushido Hanko* `TM` yang tajam di layar Retina tanpa pikselasi |

### Sorotan Rekayasa Frontend (*Engineering Highlights*)

1. **Strict Circular Drop-Zone Hit-Testing (`getBoundingClientRect` + Euclidean Distance)**
   Berbeda dari *drag-and-drop* kotak standar yang menerima item di area sudut kosong di luar mangkuk, validasi pelepasan bahan menghitung jarak Euclidean koordinat kursor/sentuhan terhadap titik pusat lingkaran mangkuk (`Math.hypot(clientX - cx, clientY - cy) <= radius`). Jika dilepas di luar bibir mangkuk, komponen otomatis memantul kembali ke kompartemen nampan (`dragSnapToOrigin`) tanpa mengubah *state*.

2. **Pixel-Locked 2.5D Multi-Layer Compositing**
   Seluruh 4 varian mangkuk (`bowl-empty`, `bowl-tori-paitan`, `bowl-tokyo-shoyu`, `bowl-spicy-tantan`) dinormalisasi ke dimensi dan titik pusat piksel identik (`740×740 px`), sehingga perpindahan kuah via `<AnimatePresence>` berlangsung mulus tanpa pergeseran bibir keramik. Susunan kedalaman diatur dalam 4 lapisan Z-Index:
   - `z-10`: Mangkuk keramik dasar & *cross-fade* kuah kaldu.
   - `z-20`: Sarang mie (*Hakata* / *Sapporo*) terpusat 62% diameter mangkuk dengan bayangan imersi ke dalam kuah.
   - `z-30`: Penataan *topping* radial non-tumpang-tindih ala *chef plating* (termasuk *visual stacking* saat kuantitas $\ge 2$).
   - `z-40`: Efek uap panas (*CSS keyframe blur wisps*) yang tetap tegak saat mangkuk berputar.

3. **Dual-Input Accessibility (Pointer Drag + Tap-to-Add + Keyboard)**
   Mendukung pengalaman *drag-and-drop* penuh di desktop sekaligus *tap-to-add* instan di layar sentuh mobile serta navigasi `Enter`/`Space` untuk aksesibilitas keyboard.

4. **Automated Food Cutout & Edge Decontamination Pipeline**
   Seluruh aset fotografi makanan telah diproses melalui *edge-connected flood-fill*, penghapusan bayangan studio netral, *signed-distance alpha feathering*, dan dekontaminasi warna tepi agar tidak meninggalkan *white halo* di atas meja kayu gelap (`#1A120E`).

---

## Struktur Direktori Proyek

```text
takashi-mura-ramen/
├── public/
│   ├── favicon.svg                  # Vektor ortografis stempel Bushido "TM" Hanko
│   └── assets/                      # Aset 2.5D PNG transparan & tekstur meja kayu WebP
├── src/
│   ├── components/
│   │   ├── TakashiLogo.tsx          # Komponen SVG logo horizontal & stempel Hanko
│   │   ├── TopHud.tsx               # Header organik Yatai & tombol aksi cepat
│   │   ├── IngredientTray.tsx       # Panel Kiri: Nampan kayu bundar 9 kompartemen + drag logic
│   │   ├── RamenBowl.tsx            # Panel Tengah: Mangkuk 2.5D berlapis + rotasi pegas & uap
│   │   ├── ThermalReceipt.tsx       # Panel Kanan: Struk termal real-time + WhatsApp CTA
│   │   └── StoreFooter.tsx          # Footer 3 kolom informasi kedai offline & sosial media
│   ├── data/
│   │   └── menu.ts                  # Data harga, deskripsi, preset Chef, & koordinat radial nampan
│   ├── utils/
│   │   └── format.ts                # Kalkulator total Rupiah & generator URI WhatsApp terenkode
│   ├── App.tsx                      # Orkestrasi state utama & sinkronisasi antar-panel
│   ├── index.css                    # Konfigurasi tema Tailwind v4, font pairing, & animasi uap
│   └── main.tsx                     # Entry point React 19
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi `18.x` atau lebih baru (direkomendasikan `v20+` / `v24+`)
- **npm** versi `9+`

### Instalasi & Mode Pengembangan
```bash
# 1. Masuk ke direktori proyek
cd takashi-mura-ramen

# 2. Instal seluruh dependensi
npm install

# 3. Jalankan server pengembangan lokal (HMR)
npm run dev
```
Buka `http://localhost:5173` di browser.

### Build untuk Produksi
```bash
# Typecheck TypeScript ketat + bundling produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi secara lokal
npm run preview
```

---

## Lisensi & Catatan Portfolio
Proyek ini dibuat sebagai demonstrasi *portfolio engineering & product design* untuk pengalaman *interactive F&B web commerce* modern. Nomor kontak dan alamat kedai pada aplikasi ini menggunakan data simulasi yang telah disanitasi.
