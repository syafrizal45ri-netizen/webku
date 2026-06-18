// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA258z479Gyklt33mf7TSLqJO7E40Lw0u4",
  authDomain: "penyewaan-playstation-3b945.firebaseapp.com",
  databaseURL: "https://penyewaan-playstation-3b945-default-rtdb.firebaseio.com",
  projectId: "penyewaan-playstation-3b945",
  storageBucket: "penyewaan-playstation-3b945.firebasestorage.app",
  messagingSenderId: "544549818108",
  appId: "1:544549818108:web:0a8ee0d4d0e9f348959179"
};

// Inisialisasi
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);