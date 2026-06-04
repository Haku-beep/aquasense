// Mesin Penghitung Mundur Jadwal, Animasi Gelembung Partikel, & Trigger Aksi Feed Now
const FeedingEngine = {
  canvas: null,
  ctx: null,
  bubbles: [],
  animationId: null,
  isFeedingActive: false,

  init() {
    this.canvas = document.getElementById('bubble-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();
    
    window.addEventListener('resize', () => this.resizeCanvas());
    
    // Bind tombol manual feed
    document.getElementById('btn-feed-now').addEventListener('click', () => this.executeFeedNow());
    
    // Jalankan siklus perhitungan mundur waktu makan (setiap detik)
    setInterval(() => this.calculateCountdown(), 1000);
  },

  resizeCanvas() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width;
    this.canvas.height = rect.height;
  },

  evaluateFeederState(isFeeding) {
    const view = document.getElementById('aquarium-display');
    const badge = document.getElementById('feeder-status-badge');
    const btn = document.getElementById('btn-feed-now');

    if (isFeeding) {
      this.isFeedingActive = true;
      view.classList.add('feeding-active');
      badge.innerText = "Feeding...";
      badge.className = "badge-status active";
      btn.setAttribute('disabled', 'true');
      this.startBubbleAnimation();
    } else {
      if (this.isFeedingActive) {
        // Berubah kembali ke kondisi siap
        this.isFeedingActive = false;
        view.classList.remove('feeding-active');
        badge.innerText = "Selesai";
        badge.className = "badge-status completed";
        setTimeout(() => {
          if (!this.isFeedingActive) {
            badge.innerText = "Siap";
            badge.className = "badge-status";
          }
        }, 3000);
        btn.removeAttribute('disabled');
        this.stopBubbleAnimation();
      }
    }
  },

  executeFeedNow() {
    const pathCtrl = `aquariums/${window.AuthEngine.deviceId}/control/feed_now`;
    window.db.ref(pathCtrl).set(true).then(() => {
      window.UIEngine.showToast("Perintah pakan berhasil dikirim ke ESP32!", "success");
    }).catch(err => {
      window.UIEngine.showToast("Gagal memproses aksi.", "error");
    });
  },

  startBubbleAnimation() {
    if (this.animationId) return;
    const loop = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Produksi gelembung acak
      if (Math.random() < 0.15) {
        this.bubbles.push({
          x: Math.random() * this.canvas.width,
          y: this.canvas.height + 10,
          r: Math.random() * 4 + 2,
          speed: Math.random() * 2 + 1
        });
      }
      
      // Update & render koordinat gelembung
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        let b = this.bubbles[i];
        b.y -= b.speed;
        this.ctx.beginPath();
        this.ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        this.ctx.fillStyle = 'rgba(0, 242, 254, 0.4)';
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        this.ctx.lineWidth = 0.5;
        this.ctx.fill();
        this.ctx.stroke();
        
        if (b.y < -10) this.bubbles.splice(i, 1);
      }
      this.animationId = requestAnimationFrame(loop);
    };
    this.animationId = requestAnimationFrame(loop);
  },

  stopBubbleAnimation() {
    cancelAnimationFrame(this.animationId);
    this.animationId = null;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.bubbles = [];
  },

  calculateCountdown() {
    const t1 = document.getElementById('input-sched-1').value;
    const t2 = document.getElementById('input-sched-2').value;
    if (!t1 || !t2) return;

    const now = new Date();
    const parseTime = (timeStr) => {
      const [h, m] = timeStr.split(':');
      const d = new Date();
      d.setHours(h, m, 0, 0);
      return d;
    };

    let target1 = parseTime(t1);
    let target2 = parseTime(t2);

    // Cari jadwal paling dekat ke depan
    let diff = target1 - now;
    if (diff < 0 && target2 - now > 0) diff = target2 - now;
    if (diff < 0) {
      // Lewat dua-duanya, ambil jadwal pertama esok hari
      target1.setDate(target1.getDate() + 1);
      diff = target1 - now;
    }

    const hrs = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    
    document.getElementById('txt-countdown').innerText = `${hrs}:${mins}:${secs}`;
  }
};

window.FeedingEngine = FeedingEngine;