# 🌴 MAMIAGRO — Powering Every Step of Your Plantation

Website promosi peralatan perkebunan (karet, sawit, perawatan kebun, dan mesin) yang dibuat sebagai **Tugas Besar Mata Kuliah Komputasi Awan** oleh **Kelompok Anak Mami**.

> ⚠️ **Catatan:** Seluruh harga produk di website ini adalah **simulasi** dan hanya dipakai untuk keperluan latihan/tugas kuliah. Website ini bukan toko online sungguhan.

---

## 📑 Daftar Isi

1. [Tentang Proyek](#-tentang-proyek)
2. [Fitur Utama](#-fitur-utama)
3. [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
4. [Struktur Folder](#-struktur-folder)
5. [Cara Menjalankan di Komputer Lokal](#-cara-menjalankan-di-komputer-lokal)
6. [Penjelasan Setiap File](#-penjelasan-setiap-file)
7. [Katalog Produk](#-katalog-produk)
8. [Panduan Mengedit Konten](#-panduan-mengedit-konten)
9. [Cara Kerja Form "Hubungi Kami"](#-cara-kerja-form-hubungi-kami)
10. [Cara Deploy ke Internet](#-cara-deploy-ke-internet)
11. [Pemecahan Masalah (Troubleshooting)](#-pemecahan-masalah-troubleshooting)
12. [Tim Pengembang](#-tim-pengembang)
13. [Catatan Kontribusi & Dokumentasi](#-catatan-kontribusi--dokumentasi)
14. [Hal yang Masih Bisa Diperbaiki](#-hal-yang-masih-bisa-diperbaiki)

---

## 📖 Tentang Proyek

**MAMIAGRO** adalah brand fiktif yang mengumpulkan perkakas perkebunan untuk **karet**, **sawit**, dan **perawatan kebun** dalam satu katalog yang mudah dibaca. Setiap produk dilengkapi:

- deskripsi singkat,
- keunggulan,
- spesifikasi,
- harga simulasi,
- tombol untuk bertanya langsung lewat email.

Tujuannya sederhana: membantu pekebun membandingkan alat sebelum bertanya, sehingga pekerjaan di lahan menjadi **lebih efektif, praktis, dan produktif**.

Website ini adalah **website statis** (hanya HTML, CSS, dan JavaScript). Tidak ada server, database, atau proses *build* — cukup buka lewat browser.

---

## ✨ Fitur Utama

| Fitur | Penjelasan |
|-------|------------|
| 🚜 **Traktor 3D interaktif** | Di bagian atas (hero) ada model traktor 3D buatan Three.js. Pengunjung bisa **menyeret (drag)** untuk memutarnya. Traktor masuk dari kiri dengan roda berputar, lampu kuning berkedip, dan ikut bergerak saat halaman di-scroll. |
| 🔍 **Pencarian produk** | Kolom pencarian memfilter produk berdasarkan nama dan deskripsi secara langsung saat mengetik. |
| 🏷️ **Filter kategori** | Tombol kategori (Semua, Karet, Sawit, Perawatan, Mesin) dibuat otomatis dari data produk. |
| 🪟 **Jendela detail produk** | Tombol **Lihat Detail** membuka *modal* berisi gambar, keunggulan, spesifikasi, dan harga. |
| 📧 **Tombol "Tanya Produk"** | Membuka Gmail (di desktop) atau aplikasi email (di HP) dengan subjek dan isi pesan yang sudah terisi otomatis. |
| 👥 **Profil tim** | Kartu anggota yang bisa diklik untuk melihat profil, fokus kerja, dan keahlian. |
| 💬 **Form Hubungi Kami** | Pesan dikirim langsung ke email kelompok lewat layanan FormSubmit, dilengkapi validasi dan perangkap spam (*honeypot*). |
| 🎞️ **Animasi saat scroll** | Teks hero muncul per kata (GSAP), elemen lain muncul halus saat terlihat di layar. |
| 📱 **Responsif** | Tampilan menyesuaikan layar desktop, tablet, dan HP, termasuk menu hamburger. |
| ♿ **Aksesibilitas** | Ada tautan "Lewati ke konten", atribut ARIA, navigasi keyboard (tombol `Esc` menutup modal), dan dukungan `prefers-reduced-motion` bagi pengguna yang tidak nyaman dengan animasi. |
| 🛟 **Cadangan (fallback)** | Jika Three.js, GSAP, atau WebGL gagal dimuat, halaman tetap bisa dipakai dan menampilkan pesan yang jelas. |

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan | Versi |
|-----------|----------|-------|
| **HTML5** | Struktur halaman | — |
| **CSS3** | Tampilan, tata letak, dan responsif | — |
| **JavaScript (Vanilla)** | Logika interaksi (tanpa framework) | ES6+ |
| [**Three.js**](https://threejs.org/) | Model traktor 3D | r128 (via CDN) |
| [**GSAP**](https://gsap.com/) + **ScrollTrigger** | Animasi teks hero dan efek scroll | 3.12.5 (via CDN) |
| [**Google Fonts**](https://fonts.google.com/) | Font *Fraunces* (judul) dan *Manrope* (isi) | — |
| [**FormSubmit**](https://formsubmit.co/) | Mengirim isi form ke email tanpa server | Layanan web |
| **Git & GitHub** | Kontrol versi dan kerja kelompok | — |
| **VS Code + Live Server** | Editor dan server lokal untuk pengembangan | Port `5502` |

**Palet warna** (didefinisikan di `style.css`):

| Nama | Kode | Pemakaian |
|------|------|-----------|
| Forest | `#123D2B` | Hijau utama |
| Deep | `#09251B` | Hijau gelap |
| Lime | `#A8D66D` | Aksen hijau muda |
| Warm | `#F5F5EF` | Latar terang |
| Orange | `#E69A42` | Aksen oranye |
| Ink | `#16221b` | Warna teks |

---

## 📂 Struktur Folder

```
Tubes_anak_mami/
├── .vscode/
│   └── settings.json        # Pengaturan Live Server (port 5502)
├── docs/
│   ├── kontribusi.csv       # Catatan kontribusi tiap anggota
│   └── hasil-uji.csv        # Hasil pengujian (saat ini masih kosong)
├── public/                  # ← Folder website (inilah yang di-deploy)
│   ├── images/              # Semua gambar (produk, foto tim, sawit)
│   │   ├── aldo.jpeg
│   │   ├── rama.png
│   │   ├── vandi.jpeg
│   │   ├── efraim.jpeg
│   │   ├── sawit.jpg
│   │   ├── penyadap.png
│   │   ├── egrek.png
│   │   ├── dodos.png
│   │   ├── parang.png
│   │   ├── gunting.png
│   │   └── traktor.png
│   ├── index.html           # Struktur halaman
│   ├── style.css            # Seluruh gaya tampilan
│   └── script.js            # Seluruh logika & 3D
├── .gitignore               # File yang tidak ikut di-commit
└── README.md                # Dokumen ini
```

---

## 🚀 Cara Menjalankan di Komputer Lokal

### Prasyarat

- Browser modern (Chrome, Edge, Firefox, atau Safari versi terbaru) yang mendukung **WebGL**.
- **Koneksi internet** — Three.js, GSAP, dan Google Fonts dimuat dari CDN.
- *(Opsional)* [Git](https://git-scm.com/) untuk meng-clone repository.
- *(Opsional)* [VS Code](https://code.visualstudio.com/) dengan ekstensi **Live Server**.

### Langkah 1 — Ambil proyek

```bash
git clone https://github.com/StepanusAldoSetiawan/Tubes_anak_mami.git
cd Tubes_anak_mami
```

Atau unduh sebagai ZIP, lalu ekstrak.

### Langkah 2 — Jalankan website

Pilih **salah satu** cara berikut.

#### Cara A — VS Code + Live Server (disarankan)

1. Buka folder proyek di VS Code.
2. Pasang ekstensi **Live Server** (oleh Ritwick Dey).
3. Klik kanan `public/index.html` → **Open with Live Server**.
4. Browser akan terbuka di `http://127.0.0.1:5502/` (port sudah diatur di `.vscode/settings.json`).

#### Cara B — Python (tanpa instalasi tambahan)

```bash
cd public
python -m http.server 5502
```

Lalu buka `http://localhost:5502` di browser.

#### Cara C — Node.js

```bash
cd public
npx serve .
```

### ⚠️ Jangan buka dengan klik dua kali (`file:///`)

Halaman tetap tampil, tetapi **form Hubungi Kami tidak akan bisa mengirim pesan**. Layanan email menolak permintaan dari alamat `file://`. Selalu jalankan lewat `http://` atau `https://` seperti cara di atas.

---

## 🗂️ Penjelasan Setiap File

### `public/index.html`

Berisi seluruh kerangka halaman, dengan urutan bagian:

| No | Bagian (`id`) | Isi |
|----|---------------|-----|
| 1 | `#beranda` (Hero) | Judul besar, tombol ajakan, dan panggung traktor 3D |
| 2 | `#tentang` | Penjelasan singkat tentang MAMIAGRO dan foto kebun sawit |
| 3 | `#produk` | Kolom cari, filter kategori, dan 6 kartu produk |
| 4 | `#keunggulan` | "Mengapa MAMIAGRO" (4 poin keunggulan) |
| 5 | `#team` | 4 kartu anggota kelompok |
| 6 | `#penyelenggara` | Nama kelompok, jumlah anggota, dan brand |
| 7 | `#kontak` | Informasi kontak dan form pesan |
| 8 | `footer` | Navigasi cepat, kategori, dan info kelompok |
| 9 | `#modal` | Jendela pop-up (dipakai oleh detail produk dan profil tim) |

> 💡 **Kartu produk dan kartu anggota tim ditulis langsung di HTML** (bukan dibuat oleh JavaScript), sehingga nama, harga, deskripsi, dan gambar mudah diedit. Di HTML ada komentar bertanda `★★★` yang menunjukkan lokasi bagian yang biasa diedit.

### `public/style.css`

Dibagi menjadi 18 bagian bernomor (lihat daftar isi di baris atas file): variabel warna, layout, navigasi, hero, produk, tim, modal, form kontak, hingga aturan responsif (`@media`) dan *reduced motion*.

### `public/script.js`

Dibagi menjadi 10 bagian bernomor:

| No | Bagian | Fungsi |
|----|--------|--------|
| 1 | **Data** | `CONTACT_EMAIL`, `PRODUCTS` (keunggulan + spesifikasi untuk modal), `TEAM` (profil anggota) |
| 2 | **Helper** | Format rupiah, pembuat tautan email (Gmail di desktop, `mailto:` di HP) |
| 3 | **Navigasi** | Menu hamburger, efek header saat scroll, *scroll-spy* (menandai menu sesuai bagian yang sedang dilihat) |
| 4 | **Modal** | Buka/tutup pop-up, kunci scroll latar, kembalikan fokus keyboard |
| 5 | **Katalog** | Pencarian, filter kategori, dan isi modal detail produk |
| 6 | **Tim** | Isi modal profil anggota |
| 7 | **Reveal** | Animasi muncul saat elemen terlihat (`IntersectionObserver`) |
| 8 | **Gerak hero** | Animasi masuk teks hero dengan GSAP + efek scroll dengan ScrollTrigger |
| 9 | **Traktor 3D** | Seluruh model traktor dibuat dari kode Three.js: tekstur digambar dengan `<canvas>`, tanpa file model 3D (`.glb`/`.obj`) |
| 10 | **Hubungi Kami** | Validasi form dan pengiriman ke FormSubmit |

### `docs/`

- `kontribusi.csv` — catatan siapa mengerjakan apa dan kapan.
- `hasil-uji.csv` — disiapkan untuk hasil pengujian website (**saat ini masih kosong**).

---

## 🛒 Katalog Produk

| ID | Produk | Kategori | Harga (simulasi) | Gambar |
|----|--------|----------|------------------|--------|
| 1 | Alat Penyadap Karet | Karet | Rp 185.000 | `penyadap.png` |
| 2 | Egrek Panen Sawit | Sawit | Rp 420.000 | `egrek.png` |
| 3 | Dodos Sawit | Sawit | Rp 260.000 | `dodos.png` |
| 4 | Parang Perkebunan | Perawatan | Rp 135.000 | `parang.png` |
| 5 | Gunting Pangkas | Perawatan | Rp 95.000 | `gunting.png` |
| 6 | Traktor dan Peralatan Pendukung | Mesin | Rp 185.000.000 | `traktor.png` |

---

## ✏️ Panduan Mengedit Konten

### 1. Mengganti email tujuan

Buka `public/script.js`, cari baris berikut (di bagian 1):

```js
const CONTACT_EMAIL = 'mamiagro20@gmail.com'; // ganti dengan email kelompok
```

Ganti dengan alamat email yang diinginkan. Perubahan ini otomatis berlaku untuk tombol **Tanya Produk**, tampilan email di bagian Kontak, dan form pengiriman pesan.

### 2. Mengubah nama, harga, deskripsi, atau gambar produk

Buka `public/index.html`, cari komentar `PRODUK ...`, lalu ubah di dalam `<article class="card">`:

```html
<article class="card" data-id="1" data-cat="Karet" data-price="185000">
  ...
  <img src="images/penyadap.png" alt="Alat Penyadap Karet" ...>   <!-- gambar -->
  ...
  <h3>Alat Penyadap Karet</h3>                                     <!-- nama -->
  <p class="desc">Pisau sadap ergonomis ...</p>                    <!-- deskripsi -->
  <p><strong>Keunggulan:</strong> ...</p>                          <!-- keunggulan singkat -->
  <p class="price">Rp 185.000 <small>(simulasi)</small></p>        <!-- harga tampilan -->
```

> **Penting:** harga yang tampil di **kartu** adalah teks di `<p class="price">`, sedangkan harga di **modal detail** diambil dari atribut `data-price`. Ubah **keduanya** agar konsisten. Untuk `data-price`, tulis angka saja tanpa titik (contoh: `185000`).

### 3. Menambah produk baru

1. Salin satu blok `<article class="card" ...>` di `index.html`, tempel setelah produk terakhir.
2. Beri `data-id` yang **unik** (misalnya `7`), serta isi `data-cat` dan `data-price`. Pada tombol, ubah juga `data-d="7"`.
3. Letakkan gambar di `public/images/` dan sesuaikan `src` pada `<img>`.
4. Di `public/script.js`, tambahkan entri baru pada objek `PRODUCTS` dengan **kunci yang sama** dengan `data-id`:

   ```js
   7: {
     pros: ['Keunggulan 1', 'Keunggulan 2', 'Keunggulan 3'],
     specs: [
       ['Bahan', '...'],
       ['Kegunaan', '...'],
       ['Perawatan', '...']
     ]
   }
   ```

5. Jika `data-cat` berisi kategori baru, **tombol filter akan muncul otomatis**.

> Jika langkah 4 terlewat, tombol **Lihat Detail** pada produk baru akan error karena datanya tidak ditemukan.

### 4. Mengubah profil anggota tim

- **Nama, peran, deskripsi singkat, dan foto** → edit di `index.html` (cari komentar `ANGGOTA 1` sampai `ANGGOTA 4`).
- **Bio, fokus kerja, keahlian, dan tautan** (muncul di jendela profil) → edit array `TEAM` di `script.js`. Urutannya sama dengan urutan kartu di HTML.

  ```js
  {
    bio: 'Profil singkat anggota.',
    tasks: ['Tugas 1', 'Tugas 2'],
    skills: ['HTML', 'CSS'],
    links: [{label: 'LinkedIn', url: 'https://...'}]   // boleh dikosongkan: []
  }
  ```

> Saat ini `bio` keempat anggota masih berupa teks bawaan ("Ganti teks ini dengan profil singkat…"), jadi sebaiknya diisi sebelum dikumpulkan.

### 5. Mengganti warna tema

Ubah nilai variabel di bagian `:root` pada `public/style.css`:

```css
:root {
  --forest: #123D2B;
  --lime:   #A8D66D;
  --orange: #E69A42;
  /* dst. */
}
```

### 6. Mengganti foto

Letakkan foto baru di `public/images/` dengan nama yang sama, atau ubah `src` di HTML. Gunakan foto berukuran wajar (idealnya di bawah 500 KB). Beberapa gambar produk saat ini berukuran sekitar 2–3 MB, sehingga halaman bisa lambat dimuat di koneksi lambat.

### 7. Menghapus cache browser setelah mengedit

`index.html` memanggil file dengan penanda versi, misalnya `style.css?v=4` dan `script.js?v=5`. Jika perubahan tidak tampil di browser pengunjung, naikkan angka versinya (contoh: `script.js?v=6`).

---

## 💬 Cara Kerja Form "Hubungi Kami"

```
Pengunjung isi form
        │
        ▼
Validasi di browser (semua kolom wajib & email valid)
        │
        ▼
Cek honeypot (kolom tersembunyi _honey) ── terisi? → anggap bot, pura-pura berhasil
        │
        ▼
Cek protokol ── file:// ? → tampilkan pesan "jalankan lewat Live Server/hosting"
        │
        ▼
POST ke https://formsubmit.co/ajax/<CONTACT_EMAIL>
        │
        ▼
FormSubmit meneruskan pesan ke email kelompok
```

**Yang perlu diketahui:**

- **Aktivasi pertama kali.** Saat pesan pertama dikirim ke sebuah alamat email, FormSubmit biasanya mengirim **email konfirmasi** ke alamat tujuan. Pemilik email harus mengklik tautan aktivasi di dalamnya. Sebelum itu, pesan belum akan diteruskan. Cek juga folder **Spam**.
- **Gagal terkirim?** Penyebab umum: tidak ada internet, *ad blocker* memblokir permintaan, atau email belum diaktifkan. Pada kondisi gagal, form menampilkan pesan error beserta tautan `mailto:` sebagai alternatif.
- **Debugging.** Buka *Developer Tools* → tab **Console**; respons server dicatat dengan awalan `[MAMIAGRO kontak]`.

---

## 🌐 Cara Deploy ke Internet

Karena website ini statis, semua folder `public/` dapat di-hosting di layanan hosting statis. Berikut beberapa pilihan umum (pilih sesuai ketentuan tugas dosen):

| Layanan | Ringkasan langkah |
|---------|-------------------|
| **GitHub Pages** | Pengaturan repo → *Pages* → pilih branch `main`. Karena file web ada di folder `public/`, salin isinya ke root atau gunakan GitHub Actions untuk mem-publish folder `public`. |
| **Netlify** | Hubungkan repo GitHub → *Publish directory* diisi `public` → *Build command* dikosongkan. |
| **Vercel** | Import repo → *Output Directory* diisi `public` → tanpa *build command*. |
| **Cloudflare Pages** | Hubungkan repo → *Build output directory* diisi `public`. |
| **Layanan cloud (S3, GCS, Azure Storage)** | Unggah isi folder `public/` ke *bucket* dan aktifkan *static website hosting*. |

Setelah online, alamat akan berawalan `https://`, sehingga form kontak bisa dipakai.

---

## 🧯 Pemecahan Masalah (Troubleshooting)

| Gejala | Kemungkinan penyebab | Solusi |
|--------|----------------------|--------|
| Traktor 3D tidak muncul, hanya ada pesan | Three.js gagal dimuat (internet bermasalah) | Periksa koneksi internet, lalu muat ulang halaman |
| Pesan "Browser atau perangkat ini tidak mendukung WebGL" | WebGL dimatikan atau perangkat terlalu lama | Aktifkan akselerasi hardware di pengaturan browser atau coba browser lain |
| Animasi teks hero tidak ada | GSAP gagal dimuat, atau sistem memakai mode *reduce motion* | Cek internet; cek pengaturan aksesibilitas sistem. Halaman tetap berfungsi tanpa animasi |
| Form menampilkan "tidak bisa mengirim kalau halaman dibuka dari file langsung" | Halaman dibuka lewat `file:///` | Jalankan lewat Live Server atau hosting |
| Form: "Tidak bisa terhubung ke layanan email" | Internet mati atau diblokir *ad blocker* | Matikan *ad blocker* untuk situs ini, atau gunakan tautan email alternatif |
| Form berhasil tapi email tidak masuk | Email tujuan belum diaktivasi di FormSubmit | Cek email konfirmasi (termasuk Spam) dan klik tautan aktivasi |
| Gambar tidak muncul | Nama file tidak cocok (huruf besar/kecil berpengaruh di hosting Linux) | Samakan penulisan nama file dengan `src` di HTML |
| Perubahan CSS/JS tidak tampil | Cache browser | Tekan `Ctrl + F5`, atau naikkan nomor `?v=` |
| Tombol "Lihat Detail" tidak bereaksi pada produk baru | `PRODUCTS` di `script.js` belum diisi untuk ID baru | Tambahkan entri sesuai `data-id` |

---

## 👥 Tim Pengembang

**Kelompok: Anak Mami** (4 anggota) · Brand proyek: **MAMIAGRO**

| No | Nama | Peran | Tanggung jawab |
|----|------|-------|----------------|
| 01 | **Stepanus Aldo Setiawan** | Project Leader | Mengkoordinasikan perencanaan dan pengembangan proyek |
| 02 | **M. Gilang Ramadhan** (Rama) | Frontend Developer | Struktur HTML dan tampilan website |
| 03 | **Kristian Vandi Hermawan** | UI/UX & Visual Designer | Desain visual, tata letak, dan aset gambar |
| 04 | **Efraim** | Documentation & Testing | Dokumentasi, pengujian, dan evaluasi website |

---

## 📝 Catatan Kontribusi & Dokumentasi

Catatan lengkap kontribusi per anggota tersimpan di [`docs/kontribusi.csv`](docs/kontribusi.csv). Ringkasannya:

| Anggota | Kontribusi utama |
|---------|------------------|
| **Aldo** | Pengetesan lokal (Live Server), pembaruan `index.html`, `style.css`, `script.js` (termasuk Versi 2.0), serta penambahan gambar traktor |
| **Vandi** | Update README, menambahkan foto Efraim dan Vandi, update HTML |
| **Rama** | Update README, menambahkan foto Rama, update `index.html`, merge branch, dan pembuatan PPT |
| **Efraim** | Evaluasi website dan penyusunan laporan |

**Alur kerja Git yang dipakai:** semua anggota bekerja di branch `main` pada repository
`https://github.com/StepanusAldoSetiawan/Tubes_anak_mami`. Sebelum mulai bekerja, jalankan `git pull`; setelah selesai, lakukan `git add`, `git commit`, lalu `git push`.

```bash
git pull origin main                 # ambil perubahan terbaru teman
git add .                            # tandai semua perubahan
git commit -m "Pesan singkat perubahan"
git push origin main                 # kirim ke GitHub
```

---

## 🔧 Hal yang Masih Bisa Diperbaiki

Beberapa hal yang ditemukan saat membaca kode, bisa dikerjakan jika ada waktu:

1. **Cadangan gambar traktor tidak cocok.** `index.html` memanggil `images/traktor.jpg` sebagai gambar cadangan saat 3D gagal, sedangkan file yang ada bernama `traktor.png`. Samakan ekstensinya.
2. **Ukuran gambar besar.** Banyak gambar `.png` berukuran 2–3 MB. Kompres (misalnya ke WebP atau JPEG) agar halaman lebih cepat.
3. **Profil tim masih bawaan.** Teks `bio` di array `TEAM` pada `script.js` belum diisi.
4. **Nama anggota masih diapit tanda kurung siku**, seperti `[Stepanus Aldo Setiawan]`, di `index.html`. Hapus tanda `[ ]` agar tampil rapi.
5. **`docs/hasil-uji.csv` masih kosong.** Isi dengan hasil pengujian (skenario, hasil yang diharapkan, hasil aktual, status).
6. **File sisa Windows.** Ada file `aldo.jpeg#Uf03aZone.Identifier` dan `vandi.jpeg#Uf03aZone.Identifier` di `public/images/` yang tidak diperlukan dan bisa dihapus.
7. **Tautan "Tanya Produk"** di HTML memakai `href="#"` sebagai penampung; alamat sebenarnya diisi oleh JavaScript. Jika JavaScript dimatikan, tombol ini tidak berfungsi.

---

## 📄 Lisensi & Penggunaan

Proyek ini dibuat untuk **keperluan pendidikan** (Tugas Besar Komputasi Awan). Nama brand, produk, dan harga bersifat **fiktif/simulasi**. Jika ingin memakai ulang kode, mohon cantumkan sumber kelompok **Anak Mami**.

---

<p align="center">© 2026 MAMIAGRO — Anak Mami</p>
