// Dependencies
import { useState, useRef, useEffect } from 'react';

// MUI Components
import { Box } from '@mui/material';

// Components
import GmapEmbeded from './GmapEmbeded';
import GmapEmbededToolBar from './GmapEmbededToolBar';

// Utils
import { logEvent } from '../../utils/Ganalytics';

const FreeGmap = () => {
    const mapRef = useRef(null);
    const [mode, setMode] = useState('directions');
    const [mapType, setMapType] = useState('roadmap');
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [travelMode, setTravelMode] = useState('driving');
    const toggleMapType = () => {
        setMapType((prevType) => (prevType === 'roadmap' ? 'satellite' : 'roadmap'));
        logEvent('Contact', 'Toggle Map Type', mapType === 'roadmap' ? 'Satellite' : 'Roadmap');
    };

    // Get user's geolocation coordinates and set as origin for directions map (embeded) on page load
    useEffect(() => {
        if (window.navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const trimmedLatitude = String(latitude).trim();
                    const trimmedLongitude = String(longitude).trim();
                    setOrigin(`${trimmedLatitude},${trimmedLongitude}`);
                    if (mapRef.current) {
                        mapRef.current.setCenter({ lat: parseFloat(trimmedLatitude), lng: parseFloat(trimmedLongitude) });
                    }
                    logEvent('Contact', 'Geolocation Success', `Lat: ${trimmedLatitude}, Lng: ${trimmedLongitude}`);
                },
                (err) => {
                    console.error('Geolocation error:', err);
                    logEvent('Contact', 'Geolocation Error', err.message);
                }
            );
        } else {
            console.error('Geolocation is not supported by this browser.');
        }
    }, []);

    return (
        <Box
            sx={{
                position: 'relative',
                // Match the Visit Us card next to the map: on desktop the
                // Grid row stretches and the card sets the row height, so
                // the map fills it (height 100%). On mobile the two stack,
                // so the map keeps its fixed 450px height.
                height: { xs: 450, md: '100%' },
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: 3,
            }}
        >
            {/* Embeded Google Maps */}
            <GmapEmbeded
                mode={mode}
                mapType={mapType}
                travelMode={travelMode}
                origin={origin}
                destination={destination}
                height="100%"
            />
            {/* Floating glass controls over the map */}
            <GmapEmbededToolBar
                setMode={setMode}
                mapType={mapType}
                toggleMapType={toggleMapType}
                setOrigin={setOrigin}
                setDestination={setDestination}
                travelMode={travelMode}
                setTravelMode={setTravelMode}
                mode={mode}
            />
        </Box>
    );
};

export default FreeGmap;
