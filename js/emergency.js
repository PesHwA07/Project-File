import { UI } from './ui.js';
import { CONFIG } from './config.js';
import { MOCK_DATA } from './data.js';

export const EmergencySystem = {
    isActive: false,
    timeoutId: null,

    trigger(mapInstance) {
        if (this.isActive) return;

        this.isActive = true;
        
        // UI Updates
        UI.DOM.emergencyBanner.classList.remove('hidden');
        document.body.classList.add('emergency-mode');
        UI.showToast("Emergency Override Enabled — Forcing Green Corridors", "error");

        // Data Updates
        if (CONFIG.USE_MOCK_API) {
            MOCK_DATA.signals.forEach(signal => {
                if (signal.status !== 'gray') {
                    // Force all to red locally for intersection safety
                    signal.emergencyOverride = true;
                    signal.status = 'red';
                    signal.stateDuration = 99;
                }
            });
        } else {
            // In a real scenario, we'd make a POST to the backend
            // fetch(`${CONFIG.API_BASE_URL}/emergency`, { method: 'POST' });
        }

        // Force an immediate map update
        if (mapInstance && typeof mapInstance.updateSignals === 'function') {
            mapInstance.updateSignals(MOCK_DATA.signals);
        }

        // Auto-deactivate after configured duration
        this.timeoutId = setTimeout(() => {
            this.deactivate(mapInstance);
        }, CONFIG.TIMING.EMERGENCY_DURATION);
    },

    deactivate(mapInstance) {
        if (!this.isActive) return;

        this.isActive = false;
        
        // UI Updates
        UI.DOM.emergencyBanner.classList.add('hidden');
        document.body.classList.remove('emergency-mode');
        UI.showToast("Emergency Overridden Resolved. Resuming Normal Operations.", "info");

        // Data Updates restore
        if (CONFIG.USE_MOCK_API) {
            MOCK_DATA.signals.forEach(signal => {
                if (signal.emergencyOverride) {
                    signal.emergencyOverride = false;
                    signal.status = Math.random() > 0.5 ? 'green' : 'red';
                    signal.stateDuration = 20 + Math.floor(Math.random() * 20);
                }
            });
        }

        // Force an immediate map update
        if (mapInstance && typeof mapInstance.updateSignals === 'function') {
            mapInstance.updateSignals(MOCK_DATA.signals);
        }

        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
            this.timeoutId = null;
        }
    }
};
