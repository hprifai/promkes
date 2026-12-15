# AGENTS.md — Next.js Promkes Puskesmas

Dokumen ini menjadi panduan kerja untuk AI coding agent dan developer yang mengubah proyek **Next.js Promkes Puskesmas**. Baca dokumen ini sebelum mengubah kode, skema database, desain, atau alur aplikasi.

---

## 1. Tujuan dan prinsip proyek

Proyek ini adalah website informasi Promosi Kesehatan dan Layanan Puskesmas untuk masyarakat. Antarmuka harus:

- Minimalis, bersih, modern, ramah masyarakat umum dan lansia.
- Mudah dibaca: kontras memadai, ukuran teks nyaman, tombol dan area klik cukup besar.
- Menggunakan bahasa Indonesia yang jelas dan tidak terlalu teknis pada antarmuka publik.
- Konsisten dengan tema teal yang sudah dipilih.
- Responsif untuk ponsel, tablet, dan desktop.
- Memperhatikan aksesibilitas, navigasi keyboard, focus state, dan `prefers-reduced-motion`.

**Jangan mendesain ulang atau mengganti tema secara sepihak.** Pertahankan struktur, komponen, dan gaya yang sudah ada kecuali pengguna meminta perubahan.

## 2. Stack teknologi dan konvensi

Stack proyek yang sudah ditetapkan:

- Next.js App Router (proyek berjalan pada Next.js 16.x; versi yang tercatat 16.4.6).
- React 19.x (versi yang tercatat 19.3.0).
- TypeScript.
- Tailwind CSS v4 (versi yang tercatat 4.3.3).
- `lucide-react` untuk ikon.
- Mysql database dengan Prisma ORM
- Vercel untuk deployment.
- Alias impor `@/*` mengarah ke `src/*`.

### Tailwind CSS v4

Gunakan pendekatan Tailwind v4 yang sudah ada:

- `@import "tailwindcss";`
- Token tema melalui `@theme` / `@theme inline` di `src/app/globals.css`.
- Jangan menambahkan `tailwind.config.js` atau mengubah proyek kembali ke konfigurasi Tailwind v3.
- Jangan mencampur pola konfigurasi v3 dengan v4.
- Pertahankan CSS variables dan utility class proyek yang sudah dipakai komponen.

### Struktur direktori

Struktur utama yang digunakan:

```text
src/
├── app/                 # Route, layout, loading, error, metadata
├── components/          # Komponen UI dan fitur
├── data/                # Data statis yang memang tidak dikelola DB
└── lib/                 # Integrasi, query, helper, utilitas
public/
└── images/              # Aset gambar publik
```

Komponen fitur ditempatkan dalam subfolder yang sesuai, misalnya:

```text
src/components/layanan-puskesmas/
src/components/animations/
src/components/layout/
```

Jangan memindahkan atau merombak struktur folder secara luas tanpa alasan dan persetujuan yang jelas.

## 3. Identitas visual dan desain

Tema final adalah **teal**,

Token warna yang sudah digunakan:

| Token | Nilai |
|---|---|
| `primary` | `#0F766E` |
| `primary-light` | `#14B8A6` |
| `primary-dark` | `#134E4A` |
| `secondary` | `#CCFBF1` |
| `secondary-light` | `#F0FDFA` |
| `secondary-dark` | `#99F6E4` |
| `surface` | `#F5FAF9` |
| `text` | `#172B2A` |
| `text-muted` | `#526866` |
| `border` | `#DCE8E5` |

Utility class yang sudah digunakan antara lain:

- `bg-primary`, `text-primary-dark`
- `bg-secondary`, `bg-surface`
- `text-text`, `text-text-muted`
- `border-border`
- `shadow-soft`, `shadow-card`, `shadow-elevated`

Gaya komponen:

- Kartu dengan sudut membulat, border halus, dan shadow lembut.
- Layout bersih dengan ruang kosong yang cukup.
- Hindari dekorasi berlebihan, animasi yang mengganggu, dan teks kecil.
- Jangan mengandalkan warna saja untuk menyampaikan status.
- Gunakan ikon Lucide yang relevan dan konsisten.
- Font proyek menggunakan Plus Jakarta Sans dan Inter melalui `next/font/google`; pertahankan konfigurasi yang ada.
- Gunakan animasi konten delay saat pertama kali muncul/ discrool

## 4. Routing dan halaman publik

Route utama yang sudah ditetapkan:

| Route | Kegunaan | Status |
|---|---|---|
| `/` | Beranda | Sudah dibangun |
| `/edukasi` | Daftar artikel edukasi | Sudah dibangun |
| `/edukasi/[slug]` | Detail artikel | Sudah dibangun |
| `/kegiatan` | Kalender kegiatan dan jadwal Posyandu | Sudah dibangun |
| `/kegiatan/semua` | Daftar semua kegiatan | Sudah dibangun |
| `/kegiatan/[slug]` | Detail kegiatan | Sudah dibangun |
| `/layanan-puskesmas` | Daftar layanan Puskesmas dan kalkulator | Sedang dikembangkan |
| `/layanan-puskesmas/[slug]` | Detail layanan dinamis | Tahap implementasi; verifikasi kode aktual |
| `/admin/...` | Area administrasi | Dikembangkan bertahap |
| `/login` atau route login aktual | Login admin | Sudah terhubung dengan Supabase Auth |

**Gunakan `/layanan-puskesmas` sebagai URL kanonis halaman layanan.** Pengguna telah mengonfirmasi URL tersebut sudah berjalan. Jangan mengembalikan navigasi ke `/layanan` atau nama lama `/layanan-promkes`. Jika alias `/layanan` tetap ada, cukup arahkan dengan redirect ke `/layanan-puskesmas`.

Pertahankan metadata, canonical URL, `generateMetadata`, dan `generateStaticParams` pada halaman yang memerlukannya. Untuk dynamic route di Next.js 16, `params` dapat berbentuk Promise; ikuti pola yang sudah digunakan di proyek.

## 5. Fitur yang telah selesai — jangan dibuat ulang

### 5.1 Edukasi kesehatan

Fitur edukasi sudah memiliki:

- Daftar artikel.
- Kategori seperti Gizi, KIA, PTM, Imunisasi, dan Umum.
- Pencarian/filter dan pagination.
- Halaman detail artikel berbasis slug.
- Metadata dan static params untuk artikel.

Data artikel sebelumnya dikelola melalui `src/data/articles.ts`. Periksa sumber data aktual sebelum mengubahnya. Hindari membuat sumber data kedua yang tidak sinkron.

### 5.2 Kegiatan dan kalender

Fitur Program dan Kegiatan telah diselesaikan. Jangan membangun ulang kecuali diminta.

Keputusan yang harus dipertahankan:

- Halaman publik `/kegiatan`.
- Daftar lengkap melalui `/kegiatan/semua`.
- Kategori: Posyandu, Penyuluhan, Pemeriksaan, Kegiatan Puskesmas.
- Status: Akan Datang, Terlaksana, Dibatalkan.
- Kegiatan yang sudah lewat tetap dipertahankan untuk kebutuhan laporan/dashboard.
- Kegiatan dibatalkan memiliki penanda visual yang jelas.
- Jangan menampilkan laporan dashboard sebagai menu publik.
- Daftar kegiatan yang sangat panjang tidak boleh membuat halaman kalender utama menjadi tidak terkendali; gunakan halaman daftar semua kegiatan.

## 6. Layanan Puskesmas — keputusan produk final

Nama fitur final adalah **Layanan Puskesmas**, bukan Layanan Promkes.

### 6.1 Tujuh layanan fisik

Daftar layanan publik final:

1. Cek Kesehatan
2. Kesehatan Ibu dan Anak
3. Imunisasi
4. Pelayanan Gizi
5. Kesehatan Gigi dan Mulut
6. Pengendalian Penyakit
7. Pelayanan Kefarmasian

Tidak ada sistem kategori layanan. Jangan membuat tabel kategori atau filter kategori tanpa permintaan baru.


### 6.2 Laboratorium

Laboratorium adalah **subbagian dari Cek Kesehatan**, bukan kartu layanan utama kedelapan.

Kebutuhan informasi pemeriksaan laboratorium:

- Nama/jenis pemeriksaan.
- Informasi atau deskripsi pemeriksaan.
- Harga (ditampilkan secara publik).
- Persyaratan.
- Persiapan pemeriksaan.
- Durasi bila tersedia.
- Gambar/thumbnail bila tersedia.


### 6.3 Kalkulator digital

Kalkulator ditampilkan langsung di halaman publik `/layanan-puskesmas`, bukan sebagai layanan fisik atau tabel database.

Kalkulator yang disepakati:

- Kalkulator BMI/IMT.
- Kalkulator Ibu Hamil.

Kalkulator kehamilan:
- Masukan HPHT.
- Hitung usia kehamilan dalam minggu dan hari.
- Hitung perkiraan tanggal persalinan (HPL) dengan asumsi standar 280 hari dari HPHT.
- Informasi perkembangan kehamilan dapat ditambahkan sesuai kebutuhan konten yang disepakati.

Ketentuan privasi:
- Kalkulasi dilakukan di browser/client.
- Jangan menyimpan input berat badan, tinggi badan, atau HPHT ke Supabase.
- Jangan mengirim data kalkulator ke server atau analytics.
- Hasil kalkulator adalah informasi awal, bukan diagnosis. Berikan catatan konsultasi dengan tenaga kesehatan.
- Tombol Reset harus tersedia setelah hasil tampil; reset satu kalkulator tidak boleh menghapus input/hasil kalkulator lain.

Klasifikasi BMI dewasa yang sebelumnya digunakan:
- `< 18.5`: berat badan kurang.
- `18.5–<25`: normal.
- `25–<30`: berat badan berlebih.
- `>= 30`: obesitas.

Jangan menyajikan klasifikasi dewasa ini sebagai standar untuk anak atau ibu hamil.

## 7. Database Mysql

Database final untuk fitur Layanan Puskesmas menggunakan **dua tabel utama saja**:

1. `puskesmas_services`
2. `laboratory_examinations`

Tidak ada tabel kategori, jadwal umum, atau kalkulator.

### 7.1 `puskesmas_services`

Kolom yang telah ditetapkan dalam migrasi:

- `id` UUID
- `name`
- `slug`
- `description`
- `content`
- `image`
- `icon`
- `is_active`
- `sort_order`
- `created_at`
- `updated_at`
- `deleted_at`

### 7.2 `laboratory_examinations`

Kolom yang telah ditetapkan:

- `id` UUID
- `service_id` FK ke layanan induk
- `title`
- `slug`
- `price NUMERIC(12,2) NOT NULL DEFAULT 0`
- `duration_minutes`
- `content_html`
- `thumbnail`
- `is_active`
- `sort_order`
- `created_at`
- `updated_at`
- `deleted_at`


### 7.3 RLS dan otorisasi

Migrasi SQL final telah dijalankan dengan sukses. Jangan meminta pengguna menjalankan ulang migrasi yang sama atau membuat ulang tabel tanpa memeriksa database aktual.

Kebijakan yang dirancang:

- Publik hanya dapat membaca layanan aktif dan belum di-soft-delete.
- Publik hanya dapat membaca pemeriksaan laboratorium aktif dan belum di-soft-delete yang parent service-nya aktif, belum di-soft-delete, dan memiliki slug `cek-kesehatan`.
- Operasi admin menggunakan fungsi `public.is_active_admin()`.
- Fungsi tersebut memeriksa `public.admin_users` berdasarkan `id = auth.uid()` dan `is_active = true`.
- Soft delete dilakukan dengan update `deleted_at`, bukan hard delete.
- Trigger `set_updated_at()` memperbarui `updated_at`.

**Penting:** sebelum menambah query, policy, atau migrasi, baca SQL/migrasi yang benar-benar ada. Jangan mengasumsikan nama kolom tambahan atau bentuk JSONB yang tidak diverifikasi.

## 9. Dashboard Admin — ruang lingkup

Dashboard Admin mengelola data layanan dan pemeriksaan laboratorium.

### Kelola Layanan Puskesmas

Fungsi yang direncanakan:
- Tambah layanan.
- Edit nama, slug, deskripsi, konten, ikon, gambar.
- Aktif/nonaktif.
- Atur urutan (`sort_order`).
- Soft delete.

### Kelola Pemeriksaan Laboratorium

Fungsi yang direncanakan:
- Tambah dan edit pemeriksaan.
- Harga.
- Informasi/deskripsi, persyaratan, persiapan pemeriksaan.
- Durasi.
- Thumbnail.
- Aktif/nonaktif.
- Atur urutan.
- Soft delete.

### Yang tidak boleh ditambahkan tanpa keputusan baru

- Menu atau tabel jadwal umum Puskesmas.
- Tabel kalkulator atau pengelolaan hasil kalkulator.
- Tabel kategori layanan.
- Upload dokumen pemeriksaan.
- Migrasi data laboratorium dari database Laravel lama.

Footer sudah menyediakan informasi kontak/hubungi kami. Tidak perlu membuat tabel `puskesmas_general_schedule`.

## 10. Animasi scroll reveal

Pengguna telah mengonfirmasi efek reveal saat scroll berjalan dan URL halaman layanan sudah menggunakan `/layanan-puskesmas`.

Komponen yang telah dirancang:

`src/components/animations/Reveal.tsx`

Menggunakan paket `motion` melalui `motion/react`, `useReducedMotion`, dan `whileInView`.

Pedoman:
- Gunakan ulang komponen `Reveal`; jangan membuat banyak implementasi animasi berbeda.
- Hormati `prefers-reduced-motion`.
- Animasi sederhana: opacity dan sedikit gerak vertikal.
- Gunakan `viewport.once` untuk mencegah animasi berulang yang mengganggu.
- Jangan membungkus elemen interaktif dengan struktur yang merusak layout/focus.
- Verifikasi apakah dependency `motion` dan file komponen sudah benar-benar terpasang sebelum mengimpor.

## 11. Pola implementasi dan kualitas kode

- Gunakan TypeScript secara konsisten; hindari `any`.
- Gunakan Server Components secara default.
- Tambahkan `"use client"` hanya jika membutuhkan state, event handler, browser API, atau interaksi client.
- Jangan mengubah seluruh halaman menjadi Client Component hanya untuk satu komponen interaktif; pisahkan komponen client.
- Gunakan `async` Server Components untuk query Supabase server-side.
- Jangan memanggil Supabase browser client untuk mengambil data publik yang sudah bisa diambil dengan server helper.
- Tangani loading, empty state, error state, data `null`, dan not-found.
- Gunakan `notFound()` untuk slug yang tidak tersedia/layanan tidak aktif.
- Jangan merender HTML dari database dengan `dangerouslySetInnerHTML` tanpa sanitasi yang benar. `content_html` harus diperlakukan sebagai konten tidak tepercaya; tentukan sanitasi dan sumber konten sebelum menampilkannya.
- Gunakan `next/image` untuk gambar jika konfigurasi sumber gambar memungkinkan; jika memakai `<img>`, pahami warning dan alasan teknisnya.
- Gunakan `Link` dari `next/link` untuk navigasi internal.
- Gunakan ikon dari `lucide-react`, bukan karakter emoji sebagai pengganti ikon UI.
- Pastikan tombol memiliki `type` yang tepat dan label aksesibel.
- Jangan membuat tombol dekoratif yang tidak memiliki aksi.
- Pertahankan metadata SEO, canonical, judul halaman, dan deskripsi.
- Jangan menyalin data dari database ke array hard-coded apabila data sudah tersedia melalui query.

## 12. Cara bekerja pada repository

Sebelum mengubah file:

1. Periksa struktur dan file aktual; jangan mengasumsikan kode yang pernah disarankan sudah ditempel pengguna.
2. Baca komponen terkait, tipe, query, route, dan CSS yang sudah ada.
3. Cari pemakaian komponen/field sebelum mengubah nama atau kontraknya.
4. Pertahankan perubahan pengguna yang sudah ada.
5. Lakukan perubahan sekecil mungkin dan konsisten dengan pola proyek.
6. Jika skema database atau bentuk data belum jelas, periksa migrasi/SQL/schema aktual terlebih dahulu; jangan menebak.

Setelah mengubah kode:

1. Jalankan pemeriksaan TypeScript/build/lint yang tersedia di `package.json`.
2. Minimal, jalankan `npm run build` jika memungkinkan.
3. Periksa route yang berubah secara lokal.
4. Laporkan file yang dibuat/diubah, keputusan penting, dan perintah verifikasi.
5. Jika build tidak dapat dijalankan, jelaskan penyebabnya; jangan mengklaim build berhasil.

Jangan:
- Menghapus file atau fitur yang sudah selesai tanpa permintaan.
- Mengulang migrasi SQL yang sudah berhasil.
- Mengganti dependency atau versi utama tanpa alasan.
- Mengubah nama route final.
- Membuat fitur yang secara eksplisit telah ditolak pengguna.
- Mengarang isi layanan medis, persyaratan klinis, tarif, atau jam layanan. Data klinis dan tarif harus berasal dari pengguna/sumber resmi/database.
- Mengklaim perubahan sudah diterapkan di repository jika hanya memberikan contoh kode.

## 13. Perintah pengembangan

Periksa `package.json` sebelum mengasumsikan script yang tersedia. Perintah umum:

```bash
npm install
npm run dev
npm run lint
npm run build
```

Jalankan server pengembangan:

```bash
npm run dev
```

Lalu buka `http://localhost:3000`.

Jika terjadi error, minta/analisis pesan terminal dan browser yang relevan. Jangan menebak penyebab hanya dari teks “404” atau “Internal Server Error”.

## 14. Status pekerjaan dan langkah berikutnya

Status berdasarkan riwayat proyek; verifikasi repository untuk memastikan perubahan yang disarankan benar-benar sudah diterapkan:

### Sudah selesai/terkonfirmasi
- Proyek Next.js App Router + TypeScript + Tailwind v4.
- Tema teal dan fondasi layout.
- Halaman Beranda.
- Halaman Edukasi dan detail artikel.
- Program/Kegiatan, kalender, daftar semua kegiatan, dan detail kegiatan.
- Supabase project, Auth email, akun admin awal.
- Migrasi SQL final dua tabel layanan berhasil.
- Pengujian Supabase pernah berhasil membaca tujuh layanan.
- Deployment Vercel pernah berhasil.
- Halaman `/layanan-puskesmas` telah dibuat dan URL tersebut sudah dikonfirmasi berfungsi.
- Efek scroll reveal telah dikonfirmasi berfungsi.
- Kalkulator BMI dan kalkulator kehamilan telah dibuat sebagai kalkulator interaktif di halaman layanan.
- Tombol reset untuk kedua kalkulator telah diminta dan kode penambahannya telah diberikan.

### Sedang dikerjakan / perlu diverifikasi
- Halaman detail dinamis `/layanan-puskesmas/[slug]`.
- Tampilan daftar pemeriksaan laboratorium dan harga publik di bawah Cek Kesehatan.
- Struktur aktual `content` JSONB dibanding asumsi `content.sections`.
- Modul Dashboard Admin CRUD untuk tujuh layanan dan pemeriksaan laboratorium.
- Verifikasi bahwa komponen `Reveal`, dependency `motion`, query helper, dan kode reset sudah benar-benar ada di repository.

### Urutan kerja yang disarankan
1. Audit repository aktual dan pastikan halaman `/layanan-puskesmas` serta query helper berjalan.
2. Selesaikan dan uji halaman detail dinamis untuk ketujuh layanan.
3. Verifikasi bentuk JSONB dan render konten layanan berdasarkan struktur aktual.
4. Selesaikan tampilan pemeriksaan laboratorium, harga, persyaratan, dan persiapan pada detail Cek Kesehatan.
5. Bangun Dashboard Admin untuk CRUD layanan.
6. Bangun Dashboard Admin untuk CRUD pemeriksaan laboratorium.
7. Uji RLS, akses admin, empty/error state, responsivitas, aksesibilitas, dan build produksi.

---

## Aturan paling penting

**Jika ada konflik antara asumsi agent dan keputusan eksplisit pengguna dalam dokumen ini, ikuti keputusan pengguna. Jika implementasi aktual berbeda dari dokumen ini, audit terlebih dahulu dan laporkan perbedaannya; jangan melakukan perubahan destruktif atau migrasi otomatis.**