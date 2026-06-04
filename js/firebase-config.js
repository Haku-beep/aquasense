// Konfigurasi Web SDK Firebase (Sesuaikan dengan data console Firebase Anda)
const firebaseConfig = {
  apiKey: "WEB_API_KEY_FIREBASE_ANDA",
  authDomain: "aquasense-penyu.firebaseapp.com",
  databaseURL: "https://aquasense-penyu-default-rtdb.asia-southeast1.firebasedatabase.app/", // ← PASTE DI SINI
  projectId: "aquasense-penyu",
  storageBucket: "aquasense-penyu.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:12345:web:abcdef"
};

// Inisialisasi Firebase secara global melalui objek window browser
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
window.db = firebase.database();