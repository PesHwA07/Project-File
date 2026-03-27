export const CONFIG = {
    USE_MOCK_API: true,
    API_BASE_URL: 'https://api.aurangabad-traffic.local',
    
    // City Center: Aurangabad (Chhatrapati Sambhaji Nagar)
    MAP_CENTER: {
        lat: 19.8762,
        lng: 75.3433,
        zoom: 14,
        minZoom: 12,
        maxZoom: 18
    },

    // Tile layers matching the design specs
    TILE_LAYERS: {
        dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        light: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    },

    // Timing configurations (seconds)
    TIMING: {
        POLLING_INTERVAL: 1000,      // 1 second UI tick
        DATA_REFRESH_INTERVAL: 5000, // 5 second data fetch (simulated)
        EMERGENCY_DURATION: 15000    // 15 seconds emergency override
    },

    // Signal default states
    SIGNAL_DEFAULTS: {
        GREEN_BASE: 45,
        YELLOW_BASE: 5,
        RED_BASE: 50,
        VARIANCE: 10 // +/- random variance
    }
};
