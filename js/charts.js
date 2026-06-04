// Penanganan Visualisasi Grafik Analisis Menggunakan Chart.js
const AnalyticsEngine = {
  chart: null,

  init() {
    const ctx = document.getElementById('historyChart').getContext('2d');
    
    // Inisialisasi Kerangka Kerja Chart kosong
    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Suhu (°C)',
            data: [],
            borderColor: '#00f2fe',
            backgroundColor: 'rgba(0, 242, 254, 0.05)',
            borderWidth: 2,
            tension: 0.3,
            yAxisID: 'y-temp'
          },
          {
            label: 'Cahaya (lx)',
            data: [],
            borderColor: '#ffc107',
            backgroundColor: 'transparent',
            borderWidth: 2,
            tension: 0.3,
            yAxisID: 'y-light'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#8892b0', font: { family: 'Plus Jakarta Sans' } } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#8892b0' } },
          'y-temp': { type: 'linear', position: 'left', grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#00f2fe' } },
          'y-light': { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#ffc107' } }
        }
      }
    });

    this.fetchHistoryLogs();
  },

  fetchHistoryLogs() {
    const rootPath = `aquariums/${window.AuthEngine.deviceId}`;
    
    // Batasi pembacaan log history ke 15 entri data terakhir saja
    window.db.ref(`${rootPath}/history`).limitToLast(15).on('value', snapshot => {
      const rawData = snapshot.val();
      if (!rawData) return;

      const timestamps = Object.keys(rawData).sort();
      const labels = [];
      const tempData = [];
      const lightData = [];

      timestamps.forEach(ts => {
        const time = new Date(parseInt(ts) * 1000).toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'});
        labels.push(time);
        tempData.push(rawData[ts].temp);
        lightData.push(rawData[ts].light);
      });

      // Update isi dataset grafik tanpa merusak instance objek
      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = tempData;
      this.chart.data.datasets[1].data = lightData;
      this.chart.update();
    });
  }
};

window.AnalyticsEngine = AnalyticsEngine;