import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const adminForm = document.getElementById("adminLogin");

if (adminForm) {
  adminForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Mengubah username menjadi format email Firebase secara otomatis
    const emailAdmin = username.includes("@") ? username : `${username}@rentalps.com`;

    try {
      // 1. Login ke Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, emailAdmin, password);
      const user = userCredential.user;

      // 2. Cek Role Admin di Realtime Database (node: users/uid/role)
      const userRef = ref(db, `users/${user.uid}`);
      const snapshot = await get(userRef);

      if (snapshot.exists() && snapshot.val().role === "admin") {
        alert("Login Admin Berhasil!");
        window.location.href = "admin-dashboard.html";
      } else {
        alert("Akses Ditolak: Anda bukan Admin.");
        await auth.signOut(); // Log out otomatis jika bukan admin
      }
    } catch (error) {
      alert("Login gagal: Username atau password salah.");
      console.error(error.message);
    }
  });
}