# Progress Proyek Personal Portfolio

## Status Akhir
- **Proyek Selesai + Peningkatan Visual Editorial Warm Minimalist** — Seluruh struktur bagian (`Home`, `About`, `Skills`, `Contact`, `Pesan`), validasi formulir WhatsApp, dan tampilan visual modern bergaya *Editorial Warm Minimalist* telah selesai dikerjakan menggunakan hanya HTML, CSS, dan Vanilla JavaScript.

## Tahap Selesai
- **Tahap 1: Inisialisasi Struktur Proyek & Kerangka HTML5** (Selesai)
  - Membuat struktur folder dan file dasar (`index.html`, `css/style.css`, `js/script.js`, `assets/images/`).

- **Tahap 2: Pembuatan Navbar & Navigasi Anchor** (Selesai)
  - Menambahkan `<header>` dan `<nav>` dengan menu **Home**, **About**, **Skills**, **Contact**, dan **Pesan** (`#home`, `#about`, `#skills`, `#contact`, `#pesan`).

- **Tahap 3: Pembuatan Bagian Home (`#home`)** (Selesai)
  - Menambahkan `<main>` dan `<section id="home">` berisi profil, keahlian, foto profil (`assets/images/profile.jpg`) dengan fallback placeholder (`#photo-fallback`), serta tombol menuju `#about` dan `#contact`.

- **Tahap 4: Pembuatan Bagian About (`#about`)** (Selesai)
  - Menambahkan `<section id="about">` berisi Biografi Singkat, Riwayat Pendidikan (`<ol>`), Pengalaman (`<ol>`), dan Minat & Tujuan.

- **Tahap 5: Pembuatan Bagian Skills (`#skills`)** (Selesai)
  - Menambahkan `<section id="skills">` berisi 6 kartu keahlian dalam tata letak CSS Grid responsif tanpa library ikon eksternal.

- **Tahap 6: Pembuatan Bagian Contact (`#contact`)** (Selesai)
  - Menambahkan `<section id="contact">` berisi informasi kontak (`tel:`, `https://wa.me/6283844757697`, `mailto:`, lokasi umum) serta tautan media sosial (Instagram, LinkedIn, TikTok).

- **Tahap 7: Pembuatan Bagian Pesan (`#pesan`) & Integrasi WhatsApp** (Selesai)
  - Menambahkan `<section id="pesan">` berisi formulir (`#message-form`) beserta validasi wajib isi dan pengalihan WhatsApp memakai `encodeURIComponent` di `js/script.js`.

- **Tahap 8: Pemeriksaan Menyeluruh & Perbaikan Akhir** (Selesai)
  - Memeriksa kesesuaian tautan navbar, ID elemen JS, format kontak, keseimbangan sintaks, dan responsivitas desktop/ponsel.

- **Tahap 9: Peningkatan Desain Visual (*Editorial Warm Minimalist*)** (Selesai)
  - Menerapkan palet warna terpusat via variabel `:root` (`#FAF8F5` latar utama, `#FFFFFF` kartu, `#18181B` teks utama, `#52525B` teks sekunder, `#BE185D` aksen rose/magenta, `#FDF2F8` aksen lembut, `#F3D5E1` / `#E5E7EB` border halus).
  - Memperbarui navbar dengan titik aksen rose menyala (`.brand-dot`), efek blur tipis, dan tombol menu pill yang responsif.
  - Memperbarui bagian Home dengan sapaan aksen (`.home-greeting`), nama besar tegas, pill tag keahlian (`.home-tags`), deskripsi singkat, tombol kontras, serta bingkai foto sudut membulat elegan (`border-radius: 26px`) dengan *soft shadow* tanpa teks di atas foto.
  - Merapikan grid simetris About (2 kolom), Skills (3 kolom desktop / 2 kolom tablet / 1 kolom ponsel), Contact (2 kolom), dan formulir Pesan dengan transisi `:hover` yang halus serta mempertahankan seluruh ID, tautan kontak/sosial, dan logika `js/script.js`.

## File dan Folder Akhir
- `index.html` — Dokumen HTML5 lengkap dengan navbar dan 5 bagian utama (`#home`, `#about`, `#skills`, `#contact`, `#pesan`).
- `css/style.css` — Stylesheet murni bergaya *Editorial Warm Minimalist* dengan variabel `:root`, Flexbox, CSS Grid, transisi halus, dan media queries responsif.
- `js/script.js` — Vanilla JavaScript (tidak diubah) untuk fallback foto profil dan validasi + pengalihan formulir Pesan ke WhatsApp.
- `assets/images/profile.jpg` — Foto profil pada bagian Home.
- `PROJECT_PROGRESS.md` — Dokumentasi progres dan daftar pengujian proyek.

## Daftar Pengujian (Setelah Pembaruan Visual)
| No | Item Pemeriksaan | Metode Pemeriksaan | Hasil |
|----|------------------|--------------------|-------|
| 1 | Path file (`index.html`, `css/style.css`, `js/script.js`, `assets/images/profile.jpg`) | Pemeriksaan file & header JPEG di workspace | Lulus — semua file ada dan `profile.jpg` valid |
| 2 | ID section (`#home`, `#about`, `#skills`, `#contact`, `#pesan`) & tautan navbar | Pencocokan `href="#..."` dengan `id` elemen di `index.html` | Lulus — seluruh target ID tetap utuh dan cocok |
| 3 | Tautan kontak & media sosial (`tel:`, `wa.me`, `mailto:`, Instagram, LinkedIn, TikTok) | Audit atribut `href`, `target`, dan `rel` pada `index.html` | Lulus — seluruh tautan asli tetap terjaga |
| 4 | Kompatibilitas `js/script.js` (fallback foto & validasi form WhatsApp) | Pencocokan seluruh ID di `js/script.js` dengan `index.html` & keseimbangan sintaks | Lulus — `js/script.js` tidak diubah dan seluruh ID cocok |
| 5 | Keseimbangan sintaks CSS & aturan responsif (`900px`, `768px`, `600px`) | Audit kurung kurawal CSS dan urutan *cascade* media query | Lulus — aturan responsif teratur di akhir file |
