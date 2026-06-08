# KOPER | Kopinya Para Pelajar

**KOPER (Kopi Pelajar)** adalah website company profile modern, responsif, dan berkonteks konversi tinggi, yang menyajikan brand kopi seduh manual Moka Pot berkualitas premium dengan harga bersahabat ramah kantong pelajar dan mahasiswa.

Proyek ini dibangun menggunakan **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, dan **TypeScript**.

---

## 🎨 Arah Desain & Identitas Brand

Website dirancang dengan estetika premium yang hangat terinspirasi oleh nuansa kedai kopi modern:
*   **Warna Utama (Coffee Browns)**: `#4E3629` & `#362217` — Memberikan kesan hangat, alami, dan aroma kopi yang mendalam.
*   **Warna Latar (Warm Creams)**: `#FDFBF7` & `#F3EDE2` — Memberikan kontras lembut, kenyamanan visual saat membaca (anti-lelah), dan kesan ramah pelajar.
*   **Warna Aksen (Slate Sage Greens)**: `#7A8F75` & `#5C6E57` — Menambahkan kontras segar yang modern, mewakili kesegaran bahan dan semangat kolaborasi akademis.
*   **Tipografi**: `Plus Jakarta Sans` (tampilan/heading berkarakter kuat) & `Inter` (bodi teks yang sangat terbaca dan bersih).

---

## 🚀 Fitur Utama

1.  **Scroll Spy Navigation**: Navbar melacak pergerakan scroll halaman menggunakan browser `IntersectionObserver` secara native untuk menandai tautan aktif dengan indikator titik transisi yang halus.
2.  **Mobile Dropdown Menu**: Navigasi mobile dirancang dengan animasi lipat accordion (`origin-top scale-y`) yang mulus, ringan, dan ramah aksesibilitas.
3.  **Hero dengan Float Animation**: Komponen visual utama memiliki efek melayang lembut berbasis CSS keyframes murni (`animate-float`) yang tidak membebani pemrosesan JavaScript.
4.  **Native Touch Carousel**: Galeri menu menggunakan pembungkus gulir snap native (`snap-x snap-mandatory flex overflow-x-auto`) sehingga memiliki performa tinggi di perangkat Android low-to-mid range. Tombol Chevron desktop disinkronkan langsung via referensi scroll JavaScript.
5.  **Stepper Proses Seduh Moka Pot**: Mengedukasi pelanggan dengan memvisualisasikan 4 langkah proses seduh khas KOPER secara terstruktur dan informatif.
6.  **FAQ Accordion Bebas Jank**: Panel pertanyaan menggunakan transisi tinggi berbasis CSS Grid (`grid-template-rows 0fr -> 1fr`) untuk menghindari hentakan tinggi yang kaku pada UI.
7.  **CTA Berkonteks Konversi Tinggi**: Menghilangkan keraguan pemesanan pelajar dengan menyematkan 3 faktor kepercayaan utama (*Tanpa Minimum Order*, *Bayar via E-Wallet*, dan *Siap Antar ke Kos/Kampus*) langsung di sebelah tombol WhatsApp.
8.  **SEO & Viewport Mobile Teroptimasi**: Konfigurasi lengkap OpenGraph, Twitter Card, sitemap otomatis, and penyuntingan `theme-color` bilah alamat browser mobile agar selaras dengan warna tema brand.

---

## 🛠️ Tech Stack & Dependensi

*   **Framework**: [Next.js 15.5](https://nextjs.org/) (App Router & Turbopack)
*   **Library UI**: [React 19](https://react.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## 📂 Struktur Direktori

```bash
Koper/
├── public/                # Aset statis (logo, ikon, gambar kopi)
│   ├── logo/
│   ├── products/
│   └── images/
├── src/
│   ├── app/               # Next.js App Router (Layout, Page, Global CSS, Sitemap, Robots)
│   │   ├── globals.css    # Desain sistem & kustom animasi
│   │   ├── layout.tsx     # Konfigurasi Font & Metadata Root
│   │   └── page.tsx
│   ├── components/        # Komponen antarmuka per bagian (Hero, Menu, FAQ, dll.)
│   ├── data/              # Sumber data teks statis (Produk, FAQ, dll.)
│   ├── lib/               # Utilitas pembantu (WhatsApp Link Helper)
│   └── types/             # Definisi tipe TypeScript
└── package.json
```

---

## ⚙️ Cara Memulai

### 1. Prasyarat
Pastikan Anda telah memasang **Node.js** (versi 18.x atau yang lebih baru).

### 2. Konfigurasi Variabel Lingkungan (Environment Variables)
Salin berkas `.env.example` menjadi `.env` atau `.env.local` di direktori utama:
```bash
cp .env.example .env.local
```
Sesuaikan nomor WhatsApp admin tujuan pada variabel berikut (gunakan kode negara tanpa simbol `+` atau spasi, contoh: `6285776965484`):
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=6285776965484
```

### 3. Instalasi Dependensi
Jalankan perintah berikut untuk memasang modul node:
```bash
npm install
```

### 4. Menjalankan Server Pengembangan (Development Server)
Mulai server lokal menggunakan Turbopack untuk kompilasi super cepat:
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) pada browser Anda.

### 5. Membangun untuk Produksi (Build for Production)
Kompilasi dan optimasi berkas siap deploy:
```bash
npm run build
```

### 6. Linting & Validasi Tipe
Jalankan verifikasi ESLint untuk memeriksa kualitas kode:
```bash
npm run lint
```
