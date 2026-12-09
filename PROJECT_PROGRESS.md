# Progress Proyek Personal Portfolio

## Status Akhir
- **Proyek Selesai + Peningkatan Visual & Animasi Scroll (Lenis + GSAP + ScrollTrigger)** — Seluruh struktur bagian (`Home`, `About`, `Skills`, `Contact`, `Pesan`), validasi formulir WhatsApp, desain *Editorial Warm Minimalist*, smooth scroll Lenis, dan animasi GSAP + ScrollTrigger telah selesai dikerjakan dalam struktur proyek HTML, CSS, dan JS murni.

## Tahap Selesai
- **Tahap 1–8:** Struktur proyek, navbar sticky, 5 bagian utama (`#home`, `#about`, `#skills`, `#contact`, `#pesan`), validasi formulir WhatsApp, dan pemeriksaan menyeluruh.
- **Tahap 9:** Peningkatan desain visual bergaya *Editorial Warm Minimalist* (`#FAF8F5`, `#FFFFFF`, `#18181B`, `#52525B`, `#BE185D`, `#FDF2F8`).
- **Tahap 10: Integrasi Lenis, GSAP, & ScrollTrigger** (Selesai)
  - Menambahkan skrip CDN **GSAP**, **ScrollTrigger**, dan **Lenis** pada `index.html` sebelum `js/script.js` sambil mempertahankan struktur folder dan path relatif yang sudah ada.
  - Menghubungkan **Lenis** dengan `ScrollTrigger.update`, `gsap.ticker.add(...)`, `gsap.ticker.lagSmoothing(0)`, serta navigasi anchor navbar agar scroll halus dan tidak bentrok.
  - Menambahkan `.lenis.lenis-smooth { scroll-behavior: auto !important; }` di `css/style.css` untuk mencegah konflik `scroll-behavior: smooth` dengan Lenis, serta menjaga `opacity: 1` bawaan tanpa menyembunyikan elemen di CSS.
  - Membuat animasi judul muncul per kata (`.home-name` dan `.section-title`) melalui pembungkus `.word-mask` dan `.word-item` tanpa merusak tata letak baris maupun spasi alami.
  - Menambahkan animasi masuk saat di-scroll pada kelompok kartu (`.about-block`, `.skill-card`, `.contact-card`) dan formulir (`.pesan-form`) dengan `clearProps: "transform,opacity"` agar kembali ke `opacity: 1` dan berpadu mulus dengan transisi `:hover` CSS.

## File dan Folder Akhir
- `index.html` — Dokumen HTML5 lengkap dengan navbar, 5 bagian utama, serta pemuatan CDN GSAP, ScrollTrigger, dan Lenis.
- `css/style.css` — Stylesheet *Editorial Warm Minimalist*, aturan `.lenis.lenis-smooth`, gaya `.word-mask` / `.word-item`, transisi hover kartu, dan aturan responsif desktop/ponsel.
- `js/script.js` — Fallback foto profil, validasi & redirect WhatsApp formulir Pesan, pembungkus kata judul, integrasi Lenis + GSAP + ScrollTrigger, serta dukungan `prefers-reduced-motion`.
- `assets/images/profile.jpg` — Foto profil pada bagian Home.
- `PROJECT_PROGRESS.md` — Dokumentasi progres dan daftar pengujian proyek.

## Daftar Pengujian (Setelah Integrasi Lenis & GSAP)
| No | Item Pemeriksaan | Metode Pemeriksaan | Hasil |
|----|------------------|--------------------|-------|
| 1 | Struktur folder (`index.html`, `css/`, `js/`, `assets/images/`) & path relatif | Pemeriksaan direktori dan atribut `href`/`src` di `index.html` | Lulus — struktur dan path relatif tidak berubah |
| 2 | Urutan pemuatan CDN GSAP, ScrollTrigger, Lenis sebelum `js/script.js` | Audit tag `<script>` di `index.html` | Lulus — urutan skrip sesuai |
| 3 | Sinkronisasi `Lenis` + `ScrollTrigger.update` + `gsap.ticker` | Audit logika `initScrollAndAnimations()` di `js/script.js` & CSS `.lenis.lenis-smooth` | Lulus — ticker dan scroll sinkron tanpa konflik CSS `scroll-behavior` |
| 4 | Keamanan visibilitas (`opacity: 1`) jika offline / `prefers-reduced-motion` | Audit CSS (tidak ada `opacity: 0` statis) & `clearProps: "transform,opacity"` pada GSAP | Lulus — elemen tetap terlihat baik di desktop maupun ponsel |
| 5 | Tautan navbar, kontak, media sosial, dan validasi formulir Pesan | Pencocokan ID, format `href`, dan keseimbangan sintaks CSS/JS via PowerShell | Lulus — seluruh fitur sebelumnya tetap utuh |
