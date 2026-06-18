import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Selamat datang kembali!");
      window.location.href = "dashboard.html"; 
    } catch (error) {
      alert(error.code === "auth/invalid-credential" ? "Email atau password salah." : error.message);
    }
  });
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      // Buat akun di Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Simpan data nama lengkap ke Realtime Database berdasarkan UID user
      await set(ref(db, "users/" + user.uid), {
        namaLengkap: nama,
        email: email,
        role: "customer",
        createdAt: new Date().toISOString()
      });

      alert("Registrasi berhasil! Silakan login.");
      window.location.href = "index.html"; // Alihkan ke halaman login
    } catch (error) {
      alert("Gagal registrasi: " + error.message);
    }
  });
}