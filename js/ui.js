// Sistem Notifikasi & Mutasi Render Antarmuka Global
const UIEngine = {
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;
    
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  updateConnectionStatus(isOnline) {
    const el = document.getElementById('status-indicator');
    const txt = document.getElementById('txt-status');
    if (isOnline) {
      el.className = "status-indicator online";
      txt.innerText = "Online";
    } else {
      el.className = "status-indicator offline";
      txt.innerText = "Offline";
    }
  },

  formatTimestamp(epoch) {
    if (!epoch) return '--:--:--';
    const date = new Date(epoch * 1000);
    return date.toLocaleTimeString('id-ID') + ' WIB';
  }
};

window.UIEngine = UIEngine;