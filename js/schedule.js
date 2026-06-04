// Penulisan Parameter Kontrol Kembali (Write-back) ke Firebase RTDB
const ConfigurationEngine = {
  init() {
    const rootPath = `aquariums/${window.AuthEngine.deviceId}`;

    // 1. Ambil & Isi Konfigurasi Jadwal dari Database
    window.db.ref(`${rootPath}/schedule`).once('value', snapshot => {
      const data = snapshot.val();
      if (data) {
        document.getElementById('input-sched-1').value = data.feed_time_1 || "08:00";
        document.getElementById('input-sched-2').value = data.feed_time_2 || "17:00";
      }
    });

    // 2. Event Listener Simpan Jadwal (Hanya Admin)
    document.getElementById('btn-save-schedule').addEventListener('click', () => {
      const t1 = document.getElementById('input-sched-1').value;
      const t2 = document.getElementById('input-sched-2').value;
      
      window.db.ref(`${rootPath}/schedule`).update({
        feed_time_1: t1,
        feed_time_2: t2
      }).then(() => {
        window.UIEngine.showToast("Jadwal makan berhasil diperbarui!", "success");
      });
    });

    // 3. Kontrol Perubahan Batas Threshold Cahaya LDR
    const slider = document.getElementById('input-threshold');
    slider.addEventListener('input', (e) => {
      document.getElementById('txt-threshold-val').innerText = e.target.value;
    });
    slider.addEventListener('change', (e) => {
      window.db.ref(`${rootPath}/control/light_threshold`).set(parseInt(e.target.value));
    });

    // 4. Kontrol Tab Perpindahan Mode Lampu
    document.getElementById('btn-mode-auto').addEventListener('click', () => this.setLampMode('AUTO'));
    document.getElementById('btn-mode-manual').addEventListener('click', () => this.setLampMode('MANUAL'));

    // 5. Sakelar Tombol Lampu Manual
    document.getElementById('btn-lamp-toggle').addEventListener('click', () => {
      const currentClass = document.getElementById('btn-lamp-toggle').classList.contains('status-on');
      window.db.ref(`${rootPath}/control/lamp_manual_state`).set(!currentClass);
    });

    this.fetchFeedingHistoryTable();
  },

  setLampMode(mode) {
    window.db.ref(`aquariums/${window.AuthEngine.deviceId}/control/lamp_mode`).set(mode);
  },

  fetchFeedingHistoryTable() {
    // Generate baris tabel histori pakan dinamis dari modifikasi data meta terupdate
    const logTable = document.getElementById('table-feed-logs');
    window.db.ref(`aquariums/${window.AuthEngine.deviceId}/meta/last_feeding`).on('value', snapshot => {
      const val = snapshot.val();
      if(val) {
        logTable.innerHTML = `
          <tr>
            <td><b class="text-cyan">${val} WIB</b></td>
            <td><span class="status-pill status-on">Selesai Beroperasi</span></td>
          </tr>
          <tr>
            <td colspan="2" class="text-muted" style="font-size:0.7rem; text-align:center;">Sistem mencatat log berbasis interval runtime terbaru.</td>
          </tr>
        `;
      }
    });
  }
};

window.ConfigurationEngine = ConfigurationEngine;