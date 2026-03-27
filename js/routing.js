import { MOCK_DATA } from './data.js';

export const Routing = {
    // Basic mock routing algorithm for the hackathon prototype
    // In production, this would call OSRM or Google Maps Directions API
    async calculateRoute(startId, endId) {
        if (startId === endId) {
            throw new Error("Start and End locations cannot be identical.");
        }

        // Simulate network delay for calculation
        await new Promise(resolve => setTimeout(resolve, 800));

        const startSignal = MOCK_DATA.signals.find(s => s.id === startId);
        const endSignal = MOCK_DATA.signals.find(s => s.id === endId);

        if (!startSignal || !endSignal) throw new Error("Invalid locations");

        // To make the prototype look good, we generate a synthetic path
        // that creates a curve between the two points to look like a road network
        // rather than just a straight crow-flies line.

        const latDiff = endSignal.lat - startSignal.lat;
        const lngDiff = endSignal.lng - startSignal.lng;
        
        // Midpoint with an offset to create a curve
        const midLat = startSignal.lat + (latDiff / 2) + (lngDiff * 0.2);
        const midLng = startSignal.lng + (lngDiff / 2) - (latDiff * 0.2);

        const path = [
            [startSignal.lat, startSignal.lng],
            [midLat, midLng], // Intermediate "routing" node
            [endSignal.lat, endSignal.lng]
        ];

        // Synthesize stats based on Euclidean distance
        const distanceDeg = Math.sqrt(latDiff*latDiff + lngDiff*lngDiff);
        const distanceKm = (distanceDeg * 111).toFixed(1); // Rough approx: 1 deg = 111km
        
        // Base time: 3 mins per km + some random traffic delay + wait times at signals
        const waitPenalty = (startSignal.avgWait + endSignal.avgWait) / 60; 
        const timeMin = Math.max(2, Math.round((distanceKm * 3) + waitPenalty + (Math.random() * 5)));
        
        // Avg congestion between the points
        const avgCongestion = (startSignal.congestion + endSignal.congestion) / 2;
        let congestionText = 'Light';
        if (avgCongestion > 3) congestionText = 'Heavy';
        else if (avgCongestion > 2) congestionText = 'Moderate';

        return {
            path,
            distance: `${distanceKm} km`,
            eta: `${timeMin} min`,
            congestion: congestionText
        };
    }
};
