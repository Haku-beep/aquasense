// Sinkronisasi Data Realtime Stream Mendengarkan Node Firebase Database
const RealtimeEngine = {
  init() {
    const rootPath = `aquariums/${window.AuthEngine.deviceId}`;
    
    // 1. Ambil Sensor Node
    window.db.ref(`${rootPath}/sensors`).on('value', snapshot => {
      const data = snapshot.val();
      if (data) {
        document.getElementById('metric-temp').innerText = data.temperature || '--';
        document.getElementById('metric-hum').innerText = data.humidity || '--';
        document.getElementById('metric-light').innerText = data.light_intensity || '--';
      }
    });

    // 2. Ambil Status Metadata & Koneksi Jaringan
    window.db.ref(`${rootPath}/meta`).on('value', snapshot => {
      const data = snapshot.val();
      if (data) {
        document.getElementById('txt-last-update').innerText = window.UIEngine.formatTimestamp(data.last_update);
        window.UIEngine.updateConnectionStatus(data.online);
        if (data.last_feeding) {
          window.lastFeedingTimeStr = data.last_feeding;
        }
      }
    });

    // 3. Ambil Node Kontrol (Status Aktuator)
    window.db.ref(`${rootPath}/control`).on('value', snapshot => {
      const data = snapshot.val();
      if (data) {
        this.syncLightingUI(data);
        window.FeedingEngine.evaluateFeederState(data.feeder_status);
      }
    });
  },

  syncLightingUI(controlData) {
    const displayCard = document.getElementById('aquarium-display');
    const statusPill = document.getElementById('txt-lamp-status-tag');
    const toggleBtn = document.getElementById('btn-lamp-toggle');
    
    // Efek visual glow aquarium jika lampu menyala
    if (controlData.lamp_status) {
      displayCard.classList.add('lamp-glow-active');
      statusPill.className = "status-pill status-on";
      statusPill.innerText = "ON";
      toggleBtn.className = "btn-toggle-switch status-on";
      toggleBtn.innerHTML = `<i class="fa-solid fa-power-off"></i> <span>Turn OFF</span>`;
    } else {
      displayCard.classList.remove('lamp-glow-active');
      statusPill.className = "status-pill status-off";
      statusPill.innerText = "OFF";
      toggleBtn.className = "btn-toggle-switch status-off";
      toggleBtn.innerHTML = `<i class="fa-solid fa-power-off"></i> <span>Turn ON</span>`;
    }

    // Sinkronisasi Mode Lampu Aktif (Auto / Manual)
    const btnAuto = document.getElementById('btn-mode-auto');
    const btnManual = document.getElementById('btn-mode-manual');
    const panelAuto = document.getElementById('container-auto-light');
    const panelManual = document.getElementById('container-manual-light');

    if (controlData.lamp_mode === 'AUTO') {
      btnAuto.classList.add('active');
      btnManual.classList.remove('active');
      panelAuto.classList.remove('hidden');
      panelManual.classList.add('hidden');
      
      document.getElementById('input-threshold').value = controlData.light_threshold || 2000;
      document.getElementById('txt-threshold-val').innerText = controlData.light_threshold || 2000;
    } else {
      btnAuto.classList.remove('active');
      btnManual.classList.add('active');
      panelAuto.classList.add('hidden');
      panelManual.classList.remove('hidden');
    }
  }
};

window.RealtimeEngine = RealtimeEngine;