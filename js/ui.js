export const UI = {
    DOM: {},

    init() {
        const ids = [
            'emergency-banner', 'weather-desc', 'temperature', 'search-input', 'search-btn',
            'online-status', 'live-clock', 'live-date', 'active-signals-count', 'city-avg-congestion',
            'city-avg-wait', 'info-panel', 'close-panel-btn', 'signal-name', 'signal-location',
            'panel-loader', 'signal-details', 'congestion-index', 'detail-congestion-dot',
            'avg-wait', 'signal-timers', 'directions-modal', 'modal-container',
            'route-start', 'route-end', 'cancel-route-btn', 'go-route-btn', 'route-summary',
            'route-dist', 'route-eta', 'route-congestion', 'toast-container',
            'toggle-traffic', 'toggle-pois', 'emergency-btn', 'directions-btn', 'poi-indicator'
        ];
        
        ids.forEach(id => {
            const camelCaseId = id.replace(/-([a-z])/g, g => g[1].toUpperCase());
            this.DOM[camelCaseId] = document.getElementById(id);
        });

        this.DOM.mapLayerBtns = document.querySelectorAll('.map-layer-btn');
        this.startClock();
    },

    startClock() {
        setInterval(() => {
            const now = new Date();
            this.DOM.liveClock.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
            this.DOM.liveDate.textContent = now.toLocaleDateString('en-GB');
        }, 1000);
    },

    updateSystemStats(stats) {
        this.DOM.activeSignalsCount.textContent = stats.activeCount;
        this.DOM.activeSignalsCount.nextElementSibling.textContent = `/${stats.totalCount}`;
        
        this.DOM.cityAvgCongestion.innerHTML = `${stats.avgCongestion} <span class="text-xs text-[#aaabb0] font-normal tracking-normal">avg</span>`;
        if(stats.avgCongestion > 3) this.DOM.cityAvgCongestion.className = "text-lg font-bold text-tertiary-container";
        else if(stats.avgCongestion > 2) this.DOM.cityAvgCongestion.className = "text-lg font-bold text-secondary";
        else this.DOM.cityAvgCongestion.className = "text-lg font-bold text-primary";

        this.DOM.cityAvgWait.textContent = stats.avgWait;
    },

    updateWeather(weather) {
        if (!weather) return;
        this.DOM.temperature.textContent = `${weather.temp}°C`;
        this.DOM.weatherDesc.textContent = weather.desc;
        const iconEl = document.getElementById('weather-icon');
        if (iconEl) iconEl.textContent = weather.icon;
    },

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `glass-panel px-4 py-3 rounded-lg border-l-4 shadow-xl flex items-center gap-3 animate-fade-in translate-x-full min-w-[300px] mb-2`;
        
        // Colors mapping
        const colors = {
            success: 'border-primary',
            error: 'border-tertiary-container',
            warning: 'border-secondary',
            info: 'border-[#3b82f6]'
        };
        
        toast.classList.add(colors[type] || colors.info);
        
        const icons = {
            success: `<svg class="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`,
            error: `<svg class="w-5 h-5 text-tertiary-container" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`,
            warning: `<svg class="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`,
            info: `<svg class="w-5 h-5 text-[#3b82f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
        };

        toast.innerHTML = `
            ${icons[type] || icons.info}
            <span class="text-sm text-white font-medium tracking-wide">${message}</span>
        `;
        
        this.DOM.toastContainer.appendChild(toast);
        
        // Slide in
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1)';
        });

        // Auto remove
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    },

    // Info Panel
    openInfoPanel() {
        this.DOM.infoPanel.classList.remove('translate-x-full');
    },
    
    closeInfoPanel() {
        this.DOM.infoPanel.classList.add('translate-x-full');
    },

    setInfoPanelLoading(isLoading) {
        if (isLoading) {
            this.DOM.panelLoader.classList.remove('hidden');
            this.DOM.signalDetails.classList.add('hidden');
        } else {
            this.DOM.panelLoader.classList.add('hidden');
            this.DOM.signalDetails.classList.remove('hidden');
        }
    },

    updateInfoPanel(data) {
        this.DOM.signalName.textContent = data.name;
        this.DOM.signalLocation.textContent = `Lat: ${data.lat.toFixed(4)}, Lng: ${data.lng.toFixed(4)}`;
        this.DOM.congestionIndex.textContent = data.congestion || '-';
        this.DOM.avgWait.textContent = data.avgWait || '-';
        
        // Congestion dot color
        const dot = this.DOM.detailCongestionDot;
        dot.className = 'w-2 h-2 rounded-full ' + (data.congestion > 3 ? 'bg-tertiary-container shadow-[0_0_8px_#fe1543]' : data.congestion > 2 ? 'bg-secondary shadow-[0_0_8px_#fdd400]' : 'bg-primary shadow-[0_0_8px_#3fff8b]');

        // Update Timers Grid
        this.DOM.signalTimers.innerHTML = '';
        if (data.status === 'gray') {
            this.DOM.signalTimers.innerHTML = `<div class="col-span-2 text-center p-4"><p class="text-[#aaabb0] italic font-mono uppercase tracking-wider">Signals currently offline</p></div>`;
            return;
        }

        const dirs = ['North', 'East', 'South', 'West'];
        const isGreen = data.status === 'green' || data.status === 'yellow';
        
        dirs.forEach((dir, i) => {
            // Opposite directions get same signal. N/S gets green, E/W gets red, and they swap.
            const isAxisGo = (i % 2 === 0) ? isGreen : !isGreen;
            const badgeBg = isAxisGo ? (data.status === 'yellow' && isGreen ? 'bg-secondary/20 text-secondary border border-secondary/30' : 'bg-primary/20 text-primary border border-primary/30') : 'bg-tertiary-container/20 text-tertiary-container border border-tertiary-container/30';
            const badgeText = isAxisGo ? (data.status === 'yellow' ? 'WARN' : 'GO') : 'STOP';
            
            const html = `
                <div class="recessed-panel p-4 flex flex-col justify-between h-28 border border-[#46484d]/10">
                    <div class="flex justify-between items-center mb-2">
                        <span class="text-sm font-semibold text-white tracking-wide">${dir}</span>
                        <span class="text-[0.6rem] font-black uppercase tracking-widest px-2 py-1 rounded ${badgeBg}">${badgeText}</span>
                    </div>
                    <div class="text-center">
                        <span class="text-4xl font-black ${isAxisGo ? 'text-white' : 'text-[#53555a]'}">${Math.max(0, data.stateDuration)}</span>
                    </div>
                </div>
            `;
            this.DOM.signalTimers.innerHTML += html;
        });
    },

    // Directions Modal
    populateRouteSelectors(signals) {
        if(!signals) return;
        const validSignals = signals.filter(s => s.status !== 'gray');
        
        const rStart = this.DOM.routeStart;
        const rEnd = this.DOM.routeEnd;
        
        const sVal = rStart.value;
        const eVal = rEnd.value;
        
        rStart.innerHTML = '<option value="" disabled selected>Select starting point...</option>';
        rEnd.innerHTML = '<option value="" disabled selected>Select destination...</option>';
        
        validSignals.forEach(s => {
            rStart.innerHTML += `<option value="${s.id}">${s.name}</option>`;
            rEnd.innerHTML += `<option value="${s.id}">${s.name}</option>`;
        });
        
        if (sVal) rStart.value = sVal;
        if (eVal) rEnd.value = eVal;
    },

    openDirectionsModal() {
        this.DOM.modalContainer.classList.remove('hidden');
        this.DOM.directionsModal.classList.remove('hidden');
        this.DOM.routeSummary.classList.add('hidden'); // Reset summary
    },
    
    closeDirectionsModal() {
        this.DOM.modalContainer.classList.add('hidden');
        this.DOM.directionsModal.classList.add('hidden');
    },

    showRouteSummary(dist, eta, congestion) {
        this.DOM.routeDist.textContent = dist;
        this.DOM.routeEta.textContent = eta;
        this.DOM.routeCongestion.textContent = congestion;
        
        const dotBg = congestion === 'Heavy' ? 'bg-tertiary-container' : (congestion === 'Moderate' ? 'bg-secondary' : 'bg-primary');
        this.DOM.routeCongestion.previousElementSibling.className = `w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] ${dotBg}`;
        this.DOM.routeCongestion.parentElement.className = `font-bold text-sm flex items-center justify-center gap-1 ${dotBg.replace('bg-', 'text-')}`;
        
        this.DOM.routeSummary.classList.remove('hidden');
    }
};
