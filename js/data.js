import { CONFIG } from './config.js';

// Mock Data Store - Chhatrapati Sambhaji Nagar (Aurangabad) Intersections
export const MOCK_DATA = {
    signals: [
        { id: 'sig_kranti', name: 'Kranti Chowk', lat: 19.8762, lng: 75.3433, status: 'green', stateDuration: 32, congestion: 1.8, avgWait: 25, history: [1.2, 1.5, 1.4, 1.8, 1.5, 1.8, 1.3] },
        { id: 'sig_paithan', name: 'Paithan Gate', lat: 19.8720, lng: 75.3270, status: 'red', stateDuration: 15, congestion: 3.2, avgWait: 55, history: [2.5, 2.8, 3.5, 4.0, 3.2, 3.3, 3.2] },
        { id: 'sig_cidco', name: 'CIDCO Bus Stand', lat: 19.8825, lng: 75.3612, status: 'green', stateDuration: 40, congestion: 2.5, avgWait: 30, history: [2.0, 2.1, 1.9, 2.4, 2.6, 2.5, 2.1] },
        { id: 'sig_railway', name: 'Railway Station', lat: 19.8688, lng: 75.3398, status: 'gray', stateDuration: 0, congestion: 0, avgWait: 0, history: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0] },
        { id: 'sig_harsul', name: 'Harsul T-Point', lat: 19.9079, lng: 75.3444, status: 'red', stateDuration: 12, congestion: 2.9, avgWait: 40, history: [1.8, 2.0, 2.5, 2.9, 2.8, 2.9, 2.4] },
        { id: 'sig_sevenhills', name: 'Seven Hills', lat: 19.8880, lng: 75.3888, status: 'yellow', stateDuration: 3, congestion: 1.5, avgWait: 20, history: [1.1, 1.3, 1.5, 1.4, 1.6, 1.5, 1.2] },
        { id: 'sig_garkheda', name: 'Garkheda Circle', lat: 19.8601, lng: 75.3640, status: 'red', stateDuration: 45, congestion: 4.1, avgWait: 75, history: [3.5, 3.8, 4.2, 4.5, 4.1, 4.1, 3.9] },
        { id: 'sig_osmanpura', name: 'Osmanpura Circle', lat: 19.8665, lng: 75.3200, status: 'green', stateDuration: 25, congestion: 2.2, avgWait: 35, history: [1.5, 1.8, 2.0, 2.2, 2.3, 2.2, 1.9] },
        { id: 'sig_pundalik', name: 'Pundalik Nagar', lat: 19.8680, lng: 75.3550, status: 'green', stateDuration: 18, congestion: 1.9, avgWait: 28, history: [1.3, 1.5, 1.8, 1.9, 2.0, 1.9, 1.6] },
        { id: 'sig_tvcenter', name: 'TV Center', lat: 19.8950, lng: 75.3400, status: 'red', stateDuration: 33, congestion: 3.5, avgWait: 60, history: [2.5, 2.9, 3.4, 3.6, 3.5, 3.5, 3.0] },
        { id: 'sig_mondha', name: 'Mondha Naka', lat: 19.8785, lng: 75.3480, status: 'yellow', stateDuration: 2, congestion: 2.8, avgWait: 42, history: [2.0, 2.3, 2.5, 2.9, 2.8, 2.8, 2.4] },
        { id: 'sig_nirala', name: 'Nirala Bazaar', lat: 19.8750, lng: 75.3350, status: 'green', stateDuration: 40, congestion: 3.8, avgWait: 65, history: [2.8, 3.2, 3.5, 3.9, 3.8, 3.8, 3.4] },
        { id: 'sig_rosahn', name: 'Roshan Gate', lat: 19.8820, lng: 75.3380, status: 'red', stateDuration: 22, congestion: 3.0, avgWait: 50, history: [2.2, 2.5, 2.8, 3.1, 3.0, 3.0, 2.6] },
        { id: 'sig_beed', name: 'Beed Bypass', lat: 19.8450, lng: 75.3450, status: 'green', stateDuration: 55, congestion: 2.1, avgWait: 32, history: [1.5, 1.7, 1.9, 2.2, 2.1, 2.1, 1.8] },
        { id: 'sig_waluj', name: 'Waluj Chowk', lat: 19.8350, lng: 75.2550, status: 'gray', stateDuration: 0, congestion: 0, avgWait: 0, history: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0] }
    ],
    trafficRoutes: [
        { id: 'r_kranti_paithan', from: 'sig_kranti', to: 'sig_paithan', path: [[19.8762, 75.3433], [19.8740, 75.3350], [19.8720, 75.3270]], congestion: 'heavy' },
        { id: 'r_kranti_mondha', from: 'sig_kranti', to: 'sig_mondha', path: [[19.8762, 75.3433], [19.8770, 75.3450], [19.8785, 75.3480]], congestion: 'moderate' },
        { id: 'r_kranti_nirala', from: 'sig_kranti', to: 'sig_nirala', path: [[19.8762, 75.3433], [19.8755, 75.3390], [19.8750, 75.3350]], congestion: 'heavy' },
        { id: 'r_mondha_cidco', from: 'sig_mondha', to: 'sig_cidco', path: [[19.8785, 75.3480], [19.8800, 75.3550], [19.8825, 75.3612]], congestion: 'light' },
        { id: 'r_paithan_osman', from: 'sig_paithan', to: 'sig_osmanpura', path: [[19.8720, 75.3270], [19.8690, 75.3230], [19.8665, 75.3200]], congestion: 'moderate' },
        { id: 'r_paithan_rail', from: 'sig_paithan', to: 'sig_railway', path: [[19.8720, 75.3270], [19.8700, 75.3330], [19.8688, 75.3398]], congestion: 'light' },
        { id: 'r_cidco_seven', from: 'sig_cidco', to: 'sig_sevenhills', path: [[19.8825, 75.3612], [19.8850, 75.3750], [19.8880, 75.3888]], congestion: 'light' },
        { id: 'r_cidco_garkheda', from: 'sig_cidco', to: 'sig_garkheda', path: [[19.8825, 75.3612], [19.8710, 75.3625], [19.8601, 75.3640]], congestion: 'heavy' },
        { id: 'r_kranti_tv', from: 'sig_kranti', to: 'sig_tvcenter', path: [[19.8762, 75.3433], [19.8850, 75.3410], [19.8950, 75.3400]], congestion: 'moderate' },
        { id: 'r_tv_harsul', from: 'sig_tvcenter', to: 'sig_harsul', path: [[19.8950, 75.3400], [19.9000, 75.3420], [19.9079, 75.3444]], congestion: 'light' },
        { id: 'r_garkheda_pundalik', from: 'sig_garkheda', to: 'sig_pundalik', path: [[19.8601, 75.3640], [19.8640, 75.3600], [19.8680, 75.3550]], congestion: 'moderate' },
        { id: 'r_rail_pundalik', from: 'sig_railway', to: 'sig_pundalik', path: [[19.8688, 75.3398], [19.8685, 75.3450], [19.8680, 75.3550]], congestion: 'light' }
    ],
    pois: [
        { id: 'poi_hosp', name: 'Government Medical College & Hospital', type: 'hospital', lat: 19.8780, lng: 75.3300, icon: '🏥' },
        { id: 'poi_mall', name: 'Prozone Mall', type: 'mall', lat: 19.8700, lng: 75.3900, icon: '🛍️' },
        { id: 'poi_uni', name: 'Dr. BAM University', type: 'university', lat: 19.9100, lng: 75.3500, icon: '🎓' },
        { id: 'poi_bank', name: 'SBI Main Branch', type: 'bank', lat: 19.8700, lng: 75.3500, icon: '🏦' },
        { id: 'poi_bust', name: 'Central Bus Stand', type: 'transit', lat: 19.8800, lng: 75.3350, icon: '🚌' },
        { id: 'poi_rail', name: 'Aurangabad Railway Station', type: 'transit', lat: 19.8688, lng: 75.3398, icon: '🚆' },
        { id: 'poi_airport', name: 'Chikkalthana Airport', type: 'transit', lat: 19.8700, lng: 75.4000, icon: '✈️' },
        { id: 'poi_cave', name: 'Aurangabad Caves', type: 'landmark', lat: 19.8967, lng: 75.3150, icon: '⛰️' }
    ],
    weather: {
        temp: 31,
        desc: 'Partly Cloudy',
        icon: '🌤️'
    }
};

// Data Store Accessors
export const DataAPI = {
    async fetchAllData() {
        if (CONFIG.USE_MOCK_API) {
            // Simulate network delay
            return new Promise(resolve => setTimeout(() => resolve(MOCK_DATA), 300));
        }
        try {
            const res = await fetch(`${CONFIG.API_BASE_URL}/data`);
            return await res.json();
        } catch (e) {
            console.error("Failed to fetch live data:", e);
            throw e;
        }
    },

    getSignalById(id) {
        return MOCK_DATA.signals.find(s => s.id === id);
    },

    getActiveSignals() {
        return MOCK_DATA.signals.filter(s => s.status !== 'gray');
    },

    getCityStats() {
        const active = this.getActiveSignals();
        if (active.length === 0) return { active: 0, avgCongestion: 0, avgWait: 0 };
        
        const sumCongestion = active.reduce((sum, s) => sum + s.congestion, 0);
        const sumWait = active.reduce((sum, s) => sum + s.avgWait, 0);
        
        return {
            activeCount: active.length,
            totalCount: MOCK_DATA.signals.length,
            avgCongestion: (sumCongestion / active.length).toFixed(1),
            avgWait: Math.round(sumWait / active.length)
        };
    },
    
    // Simulates the tick of time for mock data
    tickSignalTimers() {
        if (!CONFIG.USE_MOCK_API) return;
        
        MOCK_DATA.signals.forEach(signal => {
            if (signal.status === 'gray' || signal.emergencyOverride) return;
            
            signal.stateDuration--;
            
            if (signal.stateDuration <= 0) {
                switch (signal.status) {
                    case 'green': 
                        signal.status = 'yellow'; 
                        signal.stateDuration = CONFIG.SIGNAL_DEFAULTS.YELLOW_BASE; 
                        break;
                    case 'yellow': 
                        signal.status = 'red'; 
                        signal.stateDuration = CONFIG.SIGNAL_DEFAULTS.RED_BASE + Math.floor(Math.random() * CONFIG.SIGNAL_DEFAULTS.VARIANCE); 
                        break;
                    case 'red': 
                        signal.status = 'green'; 
                        signal.stateDuration = CONFIG.SIGNAL_DEFAULTS.GREEN_BASE + Math.floor(Math.random() * CONFIG.SIGNAL_DEFAULTS.VARIANCE); 
                        break;
                }
            }
        });
    }
};
