import { CONFIG } from './config.js';
import { DataAPI, MOCK_DATA } from './data.js';
import { TrafficMap } from './map.js';
import { UI } from './ui.js';
import { Charts } from './charts.js';
import { EmergencySystem } from './emergency.js';
import { Routing } from './routing.js';

class App {
    constructor() {
        this.mapManager = null;
        this.dataLoopId = null;
        this.tickLoopId = null;
        this.activeSignalId = null;
    }

    async init() {
        console.log("Initializing Observatory Command Center...");
        
        UI.init();
        this.mapManager = new TrafficMap('map');

        // Initial data load
        try {
            await this.refreshData();
            this.bindEvents();
            this.startLoops();
            
            // Initial UI populates
            UI.populateRouteSelectors(MOCK_DATA.signals);
            Charts.renderMiniSparkline('mini-sparkline', [2.1, 2.3, 2.0, 2.5, 2.8, 2.6, 2.4]);
            Charts.renderCityOverviewChart('city-overview-chart', MOCK_DATA.signals);

            UI.showToast("System Online. Connected to city grid.", "success");
        } catch (e) {
            UI.showToast("Critical failure: Cannot connect to telemetry.", "error");
        }
    }

    async refreshData() {
        if (!EmergencySystem.isActive) {
            const data = await DataAPI.fetchAllData();
            this.mapManager.updateSignals(data.signals);
            this.mapManager.updateTrafficRoutes(data.trafficRoutes);
            this.mapManager.updatePOIs(data.pois);
            
            UI.updateSystemStats(DataAPI.getCityStats());
            UI.updateWeather(data.weather);
        }
    }

    startLoops() {
        // UI Tick Loop (1 second)
        this.tickLoopId = setInterval(() => {
            DataAPI.tickSignalTimers();
            
            if (!EmergencySystem.isActive) {
                this.mapManager.updateSignals(MOCK_DATA.signals);
                
                // Keep the open info panel updated live
                if (this.activeSignalId) {
                    const activeSignal = DataAPI.getSignalById(this.activeSignalId);
                    if (activeSignal) {
                        UI.updateInfoPanel(activeSignal);
                    }
                }
            }
        }, CONFIG.TIMING.POLLING_INTERVAL);

        // Data Refresh Loop (5 seconds)
        this.dataLoopId = setInterval(() => {
            this.refreshData();
        }, CONFIG.TIMING.DATA_REFRESH_INTERVAL);
    }

    bindEvents() {
        // Map Interactivity
        this.mapManager.onSignalClick(async (signalId) => {
            this.activeSignalId = signalId;
            UI.openInfoPanel();
            UI.setInfoPanelLoading(true);
            
            // Fly to marker
            this.mapManager.flyToSignal(signalId);
            
            // Simulate fetch delay for realism
            await new Promise(resolve => setTimeout(resolve, 400));
            
            const signalData = DataAPI.getSignalById(signalId);
            UI.updateInfoPanel(signalData);
            Charts.renderCongestionChart('congestion-chart', signalData.history);
            UI.setInfoPanelLoading(false);
        });

        // UI Panel Controls
        UI.DOM.closePanelBtn.addEventListener('click', () => {
            UI.closeInfoPanel();
            this.activeSignalId = null;
        });

        const closeAnalytics = document.getElementById('close-analytics-btn');
        if (closeAnalytics) {
            closeAnalytics.addEventListener('click', () => {
                document.getElementById('analytics-modal').classList.add('hidden');
                UI.DOM.modalContainer.classList.add('hidden');
            });
        }
        
        const openAnalytics = document.getElementById('open-analytics-btn');
        if (openAnalytics) {
            openAnalytics.addEventListener('click', () => {
                Charts.renderCityOverviewChart('city-overview-chart', MOCK_DATA.signals);
                const tops = [...MOCK_DATA.signals].sort((a,b) => b.congestion - a.congestion).slice(0, 5);
                const list = document.getElementById('bottleneck-list');
                list.innerHTML = '';
                tops.forEach(t => {
                    const color = t.congestion > 3 ? 'text-tertiary-container' : 'text-secondary';
                    list.innerHTML += `<li class="flex justify-between items-center text-sm border-b border-[#46484d]/30 pb-2"><span class="text-white">${t.name}</span><span class="${color} font-bold">${t.congestion}</span></li>`;
                });
                
                UI.DOM.modalContainer.classList.remove('hidden');
                document.getElementById('analytics-modal').classList.remove('hidden');
            });
        }

        // Map Layer Toggles
        UI.DOM.mapLayerBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Reset styles
                UI.DOM.mapLayerBtns.forEach(b => {
                    b.classList.remove('bg-primary/10', 'border-primary/20', 'text-primary');
                    b.classList.add('text-[#aaabb0]');
                });
                // Activate
                btn.classList.add('bg-primary/10', 'border-primary/20', 'text-primary');
                btn.classList.remove('text-[#aaabb0]');
                
                this.mapManager.switchTileLayer(btn.dataset.layer);
            });
        });

        // Overlay Toggles
        UI.DOM.toggleTraffic.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            btn.classList.toggle('text-primary');
            btn.classList.toggle('text-[#aaabb0]');
            if (btn.classList.contains('text-primary')) {
                btn.innerHTML = `<svg class="w-6 h-6 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg><span class="absolute -bottom-1 -right-1 w-2 h-2 bg-primary rounded-full shadow-[0_0_5px_#3fff8b]"></span>`;
                this.mapManager.toggleLayerGroup('traffic', true);
            } else {
                btn.innerHTML = `<svg class="w-6 h-6 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`;
                this.mapManager.toggleLayerGroup('traffic', false);
            }
        });

        UI.DOM.togglePois.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            btn.classList.toggle('text-primary');
            btn.classList.toggle('text-[#aaabb0]');
            const ind = document.getElementById('poi-indicator');
            if (btn.classList.contains('text-primary')) {
                ind.classList.remove('hidden', 'bg-[#aaabb0]');
                ind.classList.add('bg-primary', 'shadow-[0_0_5px_#3fff8b]');
                this.mapManager.toggleLayerGroup('pois', true);
            } else {
                ind.classList.add('hidden');
                this.mapManager.toggleLayerGroup('pois', false);
            }
        });

        // Search Focus & Action
        UI.DOM.searchBtn.addEventListener('click', () => {
            const query = UI.DOM.searchInput.value.toLowerCase();
            if (!query) return;
            
            const matchedSignal = MOCK_DATA.signals.find(s => s.name.toLowerCase().includes(query));
            if (matchedSignal) {
                this.activeSignalId = matchedSignal.id;
                this.mapManager.flyToSignal(matchedSignal.id);
                UI.openInfoPanel();
                UI.updateInfoPanel(matchedSignal);
                Charts.renderCongestionChart('congestion-chart', matchedSignal.history);
            } else {
                UI.showToast(`No intersection found matching "${query}"`, "warning");
            }
        });

        UI.DOM.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') UI.DOM.searchBtn.click();
        });

        // Emergency
        UI.DOM.emergencyBtn.addEventListener('click', () => {
            EmergencySystem.trigger(this.mapManager);
        });

        // Routing
        UI.DOM.directionsBtn.addEventListener('click', () => {
            UI.openDirectionsModal();
        });

        UI.DOM.cancelRouteBtn.addEventListener('click', () => {
            UI.closeDirectionsModal();
            this.mapManager.clearRoute();
        });

        UI.DOM.goRouteBtn.addEventListener('click', async () => {
            const startId = UI.DOM.routeStart.value;
            const endId = UI.DOM.routeEnd.value;

            if (!startId || !endId) {
                UI.showToast("Please select both origin and destination.", "error");
                return;
            }

            const btn = UI.DOM.goRouteBtn;
            btn.disabled = true;
            btn.innerHTML = `<span class="animate-pulse">Calculating...</span>`;

            try {
                const routeData = await Routing.calculateRoute(startId, endId);
                
                UI.showRouteSummary(routeData.distance, routeData.eta, routeData.congestion);
                this.mapManager.plotRoute(routeData.path);
                UI.showToast("Optimal route calculated.", "success");
                
                setTimeout(() => UI.closeDirectionsModal(), 2000);
            } catch (error) {
                UI.showToast(error.message, "error");
            } finally {
                btn.disabled = false;
                btn.innerHTML = `Calculate & Plot`;
            }
        });
    }
}

// Bootstrap
document.addEventListener('DOMContentLoaded', () => {
    window.AppInstance = new App();
    window.AppInstance.init();
});
