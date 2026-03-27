import { CONFIG } from './config.js';
import { DataAPI } from './data.js';

export class TrafficMap {
    constructor(containerId) {
        this.map = L.map(containerId, { 
            zoomControl: false,
            attributionControl: false // We reposition it through CSS
        }).setView([CONFIG.MAP_CENTER.lat, CONFIG.MAP_CENTER.lng], CONFIG.MAP_CENTER.zoom);

        // Layers setup
        this.tileLayers = {
            dark: L.tileLayer(CONFIG.TILE_LAYERS.dark, { maxZoom: 19 }),
            light: L.tileLayer(CONFIG.TILE_LAYERS.light, { maxZoom: 19 }),
            satellite: L.tileLayer(CONFIG.TILE_LAYERS.satellite, { maxZoom: 19 })
        };
        
        this.activeLayerName = 'dark';
        this.tileLayers[this.activeLayerName].addTo(this.map);
        
        L.control.zoom({ position: 'bottomright' }).addTo(this.map);
        L.control.attribution({ position: 'bottomleft' }).addTo(this.map);

        // Feature layer groups
        this.signalLayer = L.featureGroup().addTo(this.map);
        this.trafficLayer = L.featureGroup().addTo(this.map);
        this.poiLayer = L.featureGroup().addTo(this.map);
        this.routeLayer = L.featureGroup().addTo(this.map);

        // Marker stores mapping id -> L.marker
        this.signalMarkers = {};
        this.poiMarkers = {};
        
        this.callbacks = {
            onSignalClick: null
        };
    }

    onSignalClick(callback) {
        this.callbacks.onSignalClick = callback;
    }

    switchTileLayer(layerName) {
        if (!this.tileLayers[layerName] || layerName === this.activeLayerName) return;
        this.map.removeLayer(this.tileLayers[this.activeLayerName]);
        this.activeLayerName = layerName;
        this.tileLayers[layerName].addTo(this.map);
    }

    toggleLayerGroup(groupName, visible) {
        if (groupName === 'traffic') {
            visible ? this.map.addLayer(this.trafficLayer) : this.map.removeLayer(this.trafficLayer);
        } else if (groupName === 'pois') {
            visible ? this.map.addLayer(this.poiLayer) : this.map.removeLayer(this.poiLayer);
        }
    }

    updateSignals(signals) {
        const currentIds = new Set(signals.map(s => s.id));
        
        // Remove stale markers
        Object.keys(this.signalMarkers).forEach(id => {
            if (!currentIds.has(id)) {
                this.signalLayer.removeLayer(this.signalMarkers[id]);
                delete this.signalMarkers[id];
            }
        });

        // Add or update
        signals.forEach(signal => {
            const time = signal.status === 'gray' ? '!' : Math.max(0, Math.round(signal.stateDuration));
            const emergencyClass = signal.emergencyOverride ? 'emergency-pulse' : '';
            
            // Neon glassmorphic marker
            const html = `
                <div class="marker-neon marker-${signal.status} ${emergencyClass}">
                    <span>${time}</span>
                </div>
            `;
            
            const icon = L.divIcon({ html: html, className: '', iconSize: [32, 32], iconAnchor: [16, 16] });

            if (this.signalMarkers[signal.id]) {
                const marker = this.signalMarkers[signal.id];
                marker.setLatLng([signal.lat, signal.lng]);
                marker.setIcon(icon);
            } else {
                const marker = L.marker([signal.lat, signal.lng], { icon: icon });
                marker.bindTooltip(signal.name, { classLabel: 'bg-surface-container text-white border-outline-variant' });
                marker.on('click', () => {
                    if (this.callbacks.onSignalClick) this.callbacks.onSignalClick(signal.id);
                });
                this.signalMarkers[signal.id] = marker;
                this.signalLayer.addLayer(marker);
            }
        });
    }

    updateTrafficRoutes(routes) {
        this.trafficLayer.clearLayers();
        routes.forEach(route => {
            let color = '#3fff8b'; // Green (light)
            if (route.congestion === 'moderate') color = '#fdd400'; // Amber
            if (route.congestion === 'heavy') color = '#fe1543'; // Red
            
            const line = L.polyline(route.path, { 
                color: color, 
                weight: route.congestion === 'heavy' ? 8 : 5, 
                opacity: 0.6,
                lineCap: 'round',
                lineJoin: 'round'
            });
            this.trafficLayer.addLayer(line);
        });
    }

    updatePOIs(pois) {
        this.poiLayer.clearLayers();
        pois.forEach(poi => {
            const html = `<div class="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-xl shadow-[0_4px_12px_rgba(0,0,0,0.5)]">${poi.icon}</div>`;
            const icon = L.divIcon({ html: html, className: '', iconSize: [32, 32], iconAnchor: [16, 16] });
            const marker = L.marker([poi.lat, poi.lng], { icon: icon });
            marker.bindTooltip(`<b>${poi.name}</b><br/><span class="text-xs text-[#aaabb0] capitalize">${poi.type}</span>`, { className: 'poi-tooltip bg-surface-container text-white border-outline-variant rounded-lg p-2' });
            this.poiLayer.addLayer(marker);
        });
    }

    plotRoute(pathNodes) {
        this.routeLayer.clearLayers();
        if (!pathNodes || pathNodes.length < 2) return;
        
        // Assuming pathNodes are array of [lat, lng] arrays
        const pathLine = L.polyline(pathNodes, {
            color: '#3fff8b', // Primary route color
            weight: 6,
            dashArray: '12, 12',
            opacity: 0.9,
            className: 'route-path-animation'
        });
        
        this.routeLayer.addLayer(pathLine);
        
        // Add start and end point markers specifically for route
        L.circleMarker(pathNodes[0], { radius: 8, color: '#3fff8b', fillColor: '#0c0e12', fillOpacity: 1, weight: 3 }).addTo(this.routeLayer);
        L.circleMarker(pathNodes[pathNodes.length - 1], { radius: 8, color: '#fdd400', fillColor: '#0c0e12', fillOpacity: 1, weight: 3 }).addTo(this.routeLayer);
        
        this.map.fitBounds(pathLine.getBounds(), { padding: [50, 50], animate: true, duration: 1.5 });
    }

    clearRoute() {
        this.routeLayer.clearLayers();
    }

    flyToSignal(signalId) {
        const marker = this.signalMarkers[signalId];
        if (marker) {
            this.map.flyTo(marker.getLatLng(), 17, { duration: 1.5 });
        }
    }
}
