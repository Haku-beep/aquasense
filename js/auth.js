// Sistem Autentikasi Menggunakan Parameter Token URL Tanpa Login Form
const AuthEngine = {
  role: 'viewer',
  deviceId: 'AQ001',
  
  // Pemetaan Token Statis Valid (Dapat dikembangkan menggunakan Firebase Auth Token)
  tokens: {
    'AQ001': 'securetoken123',
    'AQ002': 'aquaman77',
    'AQ003': 'nemo321'
  },

  init() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Ambil parameter ID perangkat dari URL, default ke AQ001 jika kosong
    if (urlParams.has('id')) {
      this.deviceId = urlParams.get('id');
    }
    document.getElementById('txt-device-id').innerText = this.deviceId;
    
    // Validasi token untuk menentukan otorisasi Admin vs Viewer
    if (urlParams.has('token')) {
      const providedToken = urlParams.get('token');
      if (this.tokens[this.deviceId] && this.tokens[this.deviceId] === providedToken) {
        this.role = 'admin';
      }
    }
    
    this.applyPermissionsUI();
  },

  applyPermissionsUI() {
    const badge = document.getElementById('badge-role');
    const adminElements = document.querySelectorAll('.admin-only');
    const inputs = document.querySelectorAll('input, button:not(.btn-primary-glow)');

    if (this.role === 'admin') {
      badge.className = "role-badge admin";
      badge.innerHTML = `<i class="fa-solid fa-user-gear"></i> Admin Mode`;
      
      // Tampilkan semua elemen khusus admin
      adminElements.forEach(el => el.classList.remove('hidden'));
      // Aktifkan interaksi input kontrol form
      inputs.forEach(input => input.removeAttribute('disabled'));
    } else {
      badge.className = "role-badge viewer";
      badge.innerHTML = `<i class="fa-solid fa-eye"></i> Viewer Mode`;
      
      // Sembunyikan kontrol kritis dan pastikan input terkunci (read-only)
      adminElements.forEach(el => el.classList.add('hidden'));
      inputs.forEach(input => input.setAttribute('disabled', 'true'));
    }
  }
};

window.AuthEngine = AuthEngine;
AuthEngine.init();