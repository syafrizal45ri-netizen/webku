import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { ref, onValue, update } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const ordersTable = document.getElementById("orders");
const paymentsTable = document.getElementById("payments");

// 1. Proteksi Halaman
onAuthStateChanged(auth, (user) => {
  if (!user) window.location.href = "admin-login.html";
});

// 2. Ambil Data Realtime
const bookingsRef = ref(db, "bookings");
onValue(bookingsRef, (snapshot) => {
  if (!snapshot.exists()) {
    ordersTable.innerHTML = "<tr><td colspan='6'>Tidak ada data booking.</td></tr>";
    paymentsTable.innerHTML = "<tr><td colspan='4'>Tidak ada data pembayaran.</td></tr>";
    return;
  }

  let ordersHtml = "";
  let paymentsHtml = "";

  snapshot.forEach((childSnapshot) => {
    const key = childSnapshot.key;
    const data = childSnapshot.val();
    const formatHarga = `Rp ${data.totalHarga.toLocaleString("id-ID")}`;

    if (data.status === "Pending") {
      // Masuk ke Tabel Data Booking
      ordersHtml += `
        <tr>
          <td>${data.email}</td>
          <td>${data.konsol}</td>
          <td>${data.tanggal} ${data.jam}</td>
          <td>${formatHarga}</td>
          <td><span style="color: #eab308;">${data.status}</span></td>
          <td><button class="btn-konfirmasi" data-id="${key}">Konfirmasi Main</button></td>
        </tr>`;
    } else {
      // Masuk ke Tabel Data Pembayaran (Sudah Bayar / Selesai)
      const nominalBayar = data.nominalBayar ? `Rp ${data.nominalBayar.toLocaleString("id-ID")}` : "-";
      const waktuBayar = data.waktuBayar ? new Date(data.waktuBayar).toLocaleTimeString("id-ID") : "-";
      const statusColor = data.status === "Selesai" ? "#22c55e" : "#38bdf8";

      paymentsHtml += `
        <tr>
          <td>${data.email}</td>
          <td>${nominalBayar}</td>
          <td>${waktuBayar}</td>
          <td><span style="color: ${statusColor};">${data.status}</span></td>
        </tr>`;
    }
  });

  ordersTable.innerHTML = ordersHtml || "<tr><td colspan='6'>Semua booking telah diproses.</td></tr>";
  paymentsTable.innerHTML = paymentsHtml || "<tr><td colspan='4'>Belum ada pembayaran masuk.</td></tr>";

  // Event Listener Tombol Konfirmasi
  document.querySelectorAll(".btn-konfirmasi").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.target.getAttribute("data-id");
      try {
        await update(ref(db, `bookings/${id}`), { status: "Selesai" });
        alert("Sesi bermain dimulai/selesai!");
      } catch (err) {
        alert("Gagal memperbarui status: " + err.message);
      }
    });
  });
});