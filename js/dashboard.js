import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { ref, push, set } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// 1. Inisialisasi Elemen DOM dengan Aman
const bookingForm = document.getElementById("bookingForm");
const konsolSelect = document.getElementById("konsol");
const durasiInput = document.getElementById("durasi");
const hargaSpan = document.getElementById("harga");

let currentUser = null;

// 2. Fungsi Hitung Harga (Dipisah agar Mandiri & Tidak Terikat Auth)
function hitungHarga() {
  if (!konsolSelect || !durasiInput || !hargaSpan) return 0;

  const tarifPerJam = konsolSelect.value === "PS3" ? 15000 : 25000;
  const durasi = parseInt(durasiInput.value, 10) || 0;
  const totalHarga = tarifPerJam * durasi;
  
  hargaSpan.textContent = totalHarga.toLocaleString("id-ID");
  return totalHarga;
}

// 3. Pasang Event Listener Langsung Saat File Dimuat
if (konsolSelect && durasiInput) {
  konsolSelect.addEventListener("change", hitungHarga);
  durasiInput.addEventListener("input", hitungHarga);
  durasiInput.addEventListener("change", hitungHarga);
}

// 4. Validasi Status Login Firebase
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    console.warn("Sesi login tidak ditemukan, mengalihkan...");
    // Sembunyikan alert sementara untuk memastikan tidak mengganggu interaksi UI
    window.location.href = "index.html";
  }
});

// 5. Proses Pengiriman Form ke Realtime Database
if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert("Kamu harus login terlebih dahulu sebelum melakukan booking!");
      window.location.href = "index.html";
      return;
    }

    const totalHarga = hitungHarga();
    if (totalHarga <= 0) {
      alert("Durasi bermain minimal 1 jam.");
      return;
    }

    try {
      const bookingRef = ref(db, "bookings");
      const newBookingRef = push(bookingRef);

      await set(newBookingRef, {
        userId: currentUser.uid,
        email: currentUser.email,
        konsol: konsolSelect.value,
        tanggal: document.getElementById("tanggal").value,
        jam: document.getElementById("jam").value,
        durasi: durasiInput.value + " Jam",
        jumlahPemain: document.getElementById("pemain").value,
        totalHarga: totalHarga,
        status: "Pending",
        createdAt: new Date().toISOString()
      });

      alert("Booking berhasil! Mengalihkan ke halaman pembayaran...");
      window.location.href = "pembayaran.html";
    } catch (error) {
      alert("Gagal menyimpan data: " + error.message);
    }
  });
}