// Berkas Utama Orkestrator Sistem PWA & Urutan Boot Aplikasi
document.addEventListener("DOMContentLoaded", () => {
  // Jalankan semua modul manajemen terlampir
  window.RealtimeEngine.init();
  window.FeedingEngine.init();
  window.AnalyticsEngine.init();
  window.ConfigurationEngine.init();

  // Daftarkan Service Worker untuk kapabilitas PWA Offline Terisolasi
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then(reg => console.log('AquaSense ServiceWorker Berhasil Terdaftar.'))
        .catch(err => console.log('Pendaftaran ServiceWorker Gagal: ', err));
    });
  }
  
  window.UIEngine.showToast("Aplikasi AquaSense berhasil dimuat.", "info");
});