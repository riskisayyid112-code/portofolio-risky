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
