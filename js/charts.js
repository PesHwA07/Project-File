export const Charts = {
    instances: {},

    // Create or update the history chart for a specific signal
    renderCongestionChart(canvasId, historyData) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.instances[canvasId]) {
            this.instances[canvasId].destroy();
        }

        // Gradient for the neon effect
        const gradient = ctx.createLinearGradient(0, 0, 0, 150);
        gradient.addColorStop(0, 'rgba(63, 255, 139, 0.4)'); // Primary color
        gradient.addColorStop(1, 'rgba(63, 255, 139, 0)');

        this.instances[canvasId] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['-6h', '-5h', '-4h', '-3h', '-2h', '-1h', 'Now'],
                datasets: [{
                    label: 'Congestion Index',
                    data: historyData,
                    borderColor: '#3fff8b', // Primary Neon Green
                    borderWidth: 2,
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#0c0e12',
                    pointBorderColor: '#3fff8b',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(23, 26, 31, 0.9)', // surface-container
                        titleColor: '#aaabb0',
                        bodyColor: '#f6f6fc',
                        borderColor: 'rgba(70, 72, 77, 0.15)',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(246, 246, 252, 0.05)' },
                        ticks: { color: '#aaabb0', font: { family: 'Inter', size: 10 } }
                    },
                    y: {
                        beginAtZero: true,
                        max: 5,
                        grid: { color: 'rgba(246, 246, 252, 0.05)' },
                        ticks: { color: '#aaabb0', font: { family: 'Inter', size: 10 }, stepSize: 1 }
                    }
                }
            }
        });
    },

    // Small sparkline for the mini analytics card (Bottom Right)
    renderMiniSparkline(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.instances[canvasId]) {
            this.instances[canvasId].destroy();
        }

        this.instances[canvasId] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1', '2', '3', '4', '5', '6', '7'],
                datasets: [{
                    data: data,
                    borderColor: '#fdd400', // Secondary Amber
                    borderWidth: 2,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: {
                    x: { display: false },
                    y: { display: false, min: Math.min(...data) * 0.8, max: Math.max(...data) * 1.2 }
                },
                layout: { padding: 0 }
            }
        });
    },

    renderCityOverviewChart(canvasId, signals) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.instances[canvasId]) {
            this.instances[canvasId].destroy();
        }

        // Top 10 congested signals
        const sorted = [...signals].sort((a, b) => b.congestion - a.congestion).slice(0, 10);
        
        this.instances[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: sorted.map(s => s.name.split(' ')[0]), // Short names
                datasets: [{
                    label: 'Congestion Level',
                    data: sorted.map(s => s.congestion),
                    backgroundColor: sorted.map(s => s.congestion > 3 ? '#fe1543' : (s.congestion > 2 ? '#fdd400' : '#3fff8b')),
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: '#aaabb0', font: { family: 'Inter', size: 10 } } },
                    y: { grid: { color: 'rgba(246, 246, 252, 0.05)' }, ticks: { color: '#aaabb0', font: { family: 'Inter', size: 10 } }, beginAtZero: true, max: 5 }
                }
            }
        });
    }
};
