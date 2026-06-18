import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { ref, query, orderByChild, equalTo, limitToLast, get, update } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const tombolKonfirmasi = document.querySelector("button");
const nominalInput = document.getElementById("nominal");
let currentUser = null;
let lastBookingKey = null;

// 1. Cek status login dan ambil data booking terakhir milik user
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "index.html";
    return;
  }
  currentUser = user;
  await ambilBookingTerakhir(user.uid);
});

async function ambilBookingTerakhir(uid) {
  try {
    const bookingRef = ref(db, "bookings");
    // Mencari data booking terakhir berdasarkan userId
    const q = query(bookingRef, orderByChild("userId"), equalTo(uid), limitToLast(1));
    const snapshot = await get(q);

    if (snapshot.exists()) {
      snapshot.forEach((childSnapshot) => {
        lastBookingKey = childSnapshot.key;
        // Otomatis isi kolom nominal dengan total harga booking
        nominalInput.value = childSnapshot.val().totalHarga;
      });
    } else {
      alert("Kamu belum memiliki riwayat booking yang aktif.");
    }
  } catch (error) {
    console.error("Gagal mengambil data booking:", error);
  }
}

// 2. Proses Konfirmasi Pembayaran
if (tombolKonfirmasi) {
  tombolKonfirmasi.addEventListener("click", async () => {
    if (!lastBookingKey) {
      alert("Data booking tidak ditemukan.");
      return;
    }

    const nominal = nominalInput.value;
    if (!nominal || nominal <= 0) {
      alert("Masukkan nominal pembayaran yang valid.");
      return;
    }

    try {
      // Update status booking menjadi 'Sudah Bayar' beserta jumlah yg dibayarkan
      const updates = {};
      updates[`/bookings/${lastBookingKey}/status`] = "Sudah Bayar";
      updates[`/bookings/${lastBookingKey}/nominalBayar`] = parseInt(nominal);
      updates[`/bookings/${lastBookingKey}/waktuBayar`] = new Date().toISOString();

      await update(ref(db), updates);

      alert("Pembayaran berhasil dikonfirmasi! Silakan tunggu verifikasi admin.");
      window.location.href = "dashboard.html";
    } catch (error) {
      alert("Gagal memproses pembayaran: " + error.message);
    }
  });
}