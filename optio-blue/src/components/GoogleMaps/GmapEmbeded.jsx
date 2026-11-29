// Dependencies
import { useEffect, useState } from 'react';

// MUI Components
import { Box, Skeleton } from '@mui/material';

const GmapEmbeded = ({ mode, mapType, travelMode, searchQuery = 'Allenhurst Cleaners', origin, destination, width, height }) => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const defaultOrigin = 'current+location';
    const defaultDestination = 'Allenhurst+Cleaners';
    const cardinalDirection = '110';
    const coordinates = '40.23369598388672,-74.00714111328125';

    const [loaded, setLoaded] = useState(false);

    let src;
    switch (mode) {
        case 'place':
            src = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${defaultDestination}&maptype=${mapType}`;
            break;
        case 'directions':
            src = `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin || defaultOrigin}&destination=${destination || defaultDestination}&maptype=${mapType}&travelmode=${travelMode || 'driving'}`;
            break;
        case 'view':
            src = `https://www.google.com/maps/embed/v1/view?key=${apiKey}&center=${coordinates}&zoom=18&maptype=satellite`;
            break;
        case 'streetview':
            src = `https://www.google.com/maps/embed/v1/streetview?key=${apiKey}&location=${coordinates}&heading=${cardinalDirection}&pitch=0&fov=90`;
            break;
        case 'search':
            src = `https://www.google.com/maps/embed/v1/search?key=${apiKey}&q=${searchQuery}&maptype=${mapType}`;
            break;
        default:
            src = `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin || defaultOrigin}&destination=${destination || defaultDestination}&maptype=${mapType}&travelmode=${travelMode || 'driving'}`;
            break;
    }

    // Show the loading skeleton again whenever the map source changes
    // (mode, map type, travel mode, or route), so the map never sits as a
    // blank rectangle while the new embed loads.
    useEffect(() => {
        setLoaded(false);
    }, [src]);

    return (
        // height "100%" means fill the wrapper: 450px on mobile (where the
        // map stacks below the card) and the full row height on desktop
        // (where the wrapper stretches to match the Visit Us card).
        <Box sx={{ position: 'relative', width: width || '100%', height: height === '100%' ? { xs: 450, md: '100%' } : height }}>
            {!loaded && (
                <Skeleton
                    variant="rectangular"
                    animation="wave"
                    sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                />
            )}
            <iframe
                width="100%"
                height="100%"
                title='Google Maps Embedded API Map'
                src={src}
                frameBorder="0"
                allowFullScreen
                loading="lazy"
                onLoad={() => setLoaded(true)}
                style={{
                    display: 'block',
                    border: 0,
                    height: '100%',
                    opacity: loaded ? 1 : 0,
                    transition: 'opacity 400ms ease',
                }}
            >
            </iframe>
        </Box>
    );
};

export default GmapEmbeded;
