// ==========================================================================
// File: js/script.js
// Deskripsi: File JavaScript utama (Vanilla JS) untuk interaktivitas website.
// ==========================================================================

// Pesan sederhana di console browser untuk memastikan file JS sudah terhubung
console.log("Script JavaScript berhasil terhubung.");

// Fallback foto profil: menampilkan placeholder jika gambar gagal dimuat
const profilePhoto = document.getElementById("profile-photo");
const photoFallback = document.getElementById("photo-fallback");

if (profilePhoto && photoFallback) {
  const showFallback = () => {
    profilePhoto.style.display = "none";
    photoFallback.style.display = "flex";
  };

  // Jika terjadi error saat memuat file gambar
  profilePhoto.addEventListener("error", showFallback);

  // Jika gambar sudah selesai diproses browser tetapi gagal terbaca (ukuran 0)
  if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
    showFallback();
  }
}

// ==========================================================================
// Formulir Pesan (#pesan): validasi input dan pengalihan ke WhatsApp
// ==========================================================================

const messageForm = document.getElementById("message-form");
const senderNameInput = document.getElementById("sender-name");
const messageSubjectInput = document.getElementById("message-subject");
const messageBodyInput = document.getElementById("message-body");
const formStatus = document.getElementById("form-status");

if (
  messageForm &&
  senderNameInput &&
  messageSubjectInput &&
  messageBodyInput &&
  formStatus
) {
  messageForm.addEventListener("submit", (event) => {
    // Mencegah reload halaman bawaan form HTML
    event.preventDefault();

    // Mengambil nilai tiap kolom dan menghapus spasi di awal/akhir teks
    const senderName = senderNameInput.value.trim();
    const messageSubject = messageSubjectInput.value.trim();
    const messageBody = messageBodyInput.value.trim();

    // Memastikan semua kolom wajib diisi
    if (!senderName || !messageSubject || !messageBody) {
      formStatus.textContent = "Semua kolom wajib diisi sebelum mengirim pesan.";
      formStatus.className = "form-status is-error";

      // Arahkan fokus ke kolom pertama yang masih kosong agar mudah diperbaiki
      if (!senderName) {
        senderNameInput.focus();
      } else if (!messageSubject) {
        messageSubjectInput.focus();
      } else {
        messageBodyInput.focus();
      }
      return;
    }

    // Menyusun isi pesan yang rapi untuk ditampilkan di WhatsApp
    const formattedMessage =
      "Halo Sayyid Ahmad Risky,\n\n" +
      "Nama: " + senderName + "\n" +
      "Judul: " + messageSubject + "\n" +
      "Pesan:\n" + messageBody;

    // Mengubah karakter khusus (spasi, baris baru, tanda baca) agar aman di URL
    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = "https://wa.me/6283844757697?text=" + encodedMessage;

    // Memberi tahu pengguna dan membuka tautan WhatsApp di tab baru
    formStatus.textContent = "Membuka WhatsApp dengan pesan Anda...";
    formStatus.className = "form-status is-success";

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// ==========================================================================
// Smooth Scroll (Lenis) & Animasi Scroll (GSAP + ScrollTrigger)
// ==========================================================================

/**
 * Memecah teks elemen judul menjadi kata per kata dalam span agar dapat
 * dianimasikan rapi tanpa merusak tata letak baris maupun spasi alami.
 */
function splitElementIntoWords(element) {
  if (!element || element.dataset.wordsSplit === "true") {
    return [];
  }

  const rawText = element.textContent.trim();
  if (!rawText) {
    return [];
  }

  const words = rawText.split(/\s+/);
  element.setAttribute("aria-label", rawText);
  element.textContent = "";

  const wordItems = [];

  words.forEach((word, index) => {
    const mask = document.createElement("span");
    mask.className = "word-mask";
    mask.setAttribute("aria-hidden", "true");

    const item = document.createElement("span");
    item.className = "word-item";
    item.textContent = word;

    mask.appendChild(item);
    element.appendChild(mask);
    wordItems.push(item);

    // Tambahkan spasi asli antar-kata agar pembungkusan baris tetap alami
    if (index < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
  });

  element.dataset.wordsSplit = "true";
  return wordItems;
}

/**
 * Menginisialisasi Lenis smooth scroll serta animasi GSAP + ScrollTrigger.
 * Jika pengguna memilih reduce-motion atau pustaka CDN tidak tersedia,
 * semua elemen tetap tampil normal (opacity: 1).
 */
function initScrollAndAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";

  if (prefersReducedMotion) {
    return;
  }

  let lenis = null;

  // 1. Setup Lenis Smooth Scroll
  if (hasLenis) {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    // Tangani klik tautan anchor (#home, #about, dll.) melalui Lenis agar mulus
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") {
          return;
        }

        const targetEl = document.querySelector(targetId);
        if (!targetEl) {
          return;
        }

        event.preventDefault();
        const navbar = document.querySelector(".navbar");
        const offset = navbar ? -(navbar.offsetHeight + 12) : -80;

        lenis.scrollTo(targetEl, { offset });
      });
    });
  }

  // 2. Hubungkan GSAP + ScrollTrigger dengan Lenis
  if (hasGsap && hasScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", window.ScrollTrigger.update);

      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      window.gsap.ticker.lagSmoothing(0);
    }

    // Animasi masuk bagian Home saat halaman pertama kali dimuat
    const homeName = document.querySelector(".home-name");
    const homeWords = splitElementIntoWords(homeName);

    const heroTimeline = window.gsap.timeline({
      defaults: { ease: "power3.out" }
    });

    heroTimeline.from(".home-greeting", {
      y: 16,
      opacity: 0,
      duration: 0.45,
      clearProps: "transform,opacity"
    });

    if (homeWords.length > 0) {
      heroTimeline.from(
        homeWords,
        {
          yPercent: 105,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "transform,opacity"
        },
        "-=0.25"
      );
    }

    heroTimeline
      .from(
        ".home-role, .home-tags li, .home-summary, .home-actions",
        {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          clearProps: "transform,opacity"
        },
        "-=0.35"
      )
      .from(
        ".home-photo-frame",
        {
          y: 22,
          scale: 0.97,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity"
        },
        "-=0.45"
      );

    // Animasi judul section muncul per kata saat di-scroll
    const sectionTitles = document.querySelectorAll(".section-title");
    sectionTitles.forEach((title) => {
      const words = splitElementIntoWords(title);
      if (words.length === 0) {
        return;
      }

      window.gsap.from(words, {
        yPercent: 105,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: title,
          start: "top 90%",
          once: true
        }
      });
    });

    // Animasi subjudul section saat di-scroll
    const sectionSubtitles = document.querySelectorAll(".section-subtitle");
    sectionSubtitles.forEach((subtitle) => {
      window.gsap.from(subtitle, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: subtitle,
          start: "top 90%",
          once: true
        }
      });
    });

    // Animasi masuk berurutan untuk tiap kelompok kartu / blok saat di-scroll
    const cardGroups = [
      { container: ".about-grid", items: ".about-block" },
      { container: ".skills-grid", items: ".skill-card" },
      { container: ".contact-grid", items: ".contact-card" }
    ];

    cardGroups.forEach((group) => {
      const containerEl = document.querySelector(group.container);
      const cards = document.querySelectorAll(group.items);
      if (!containerEl || cards.length === 0) {
        return;
      }

      window.gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        // Hapus inline transform/opacity setelah selesai agar transisi hover CSS bekerja mulus
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: containerEl,
          start: "top 88%",
          once: true
        }
      });
    });

    // Animasi masuk formulir Pesan saat di-scroll
    const pesanForm = document.querySelector(".pesan-form");
    if (pesanForm) {
      window.gsap.from(pesanForm, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: pesanForm,
          start: "top 90%",
          once: true
        }
      });
    }

    // Perbarui posisi ScrollTrigger setelah seluruh aset halaman selesai dimuat
    window.addEventListener("load", () => {
      window.ScrollTrigger.refresh();
    });
  } else if (lenis) {
    // Fallback loop jika Lenis aktif tetapi GSAP tidak tersedia
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

initScrollAndAnimations();
