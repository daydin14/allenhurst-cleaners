// Dependencies
import { useEffect, useState } from 'react';

// MUI Components
import { Box, Link, Skeleton, Stack, Typography } from '@mui/material';

const GmapEmbeded = ({ mode, mapType, travelMode, origin, destination, height }) => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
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
        default:
            // The Embed API's directions mode takes the travel method
            // as `mode=` (driving/walking/transit) — `travelmode=`
            // belongs to the server-side Directions/Routes API and
            // Google rejects the embed request with "Unexpected
            // parameter 'travelmode'" if it is used here.
            // Origin is required and must be a place name, address,
            // plus code, lat/lng or place ID. 'current+location' is
            // not a valid origin here (that shortcut only works in
            // the maps/dir/?api=1 links), so without a real origin
            // show the shop itself instead of a Google error.
            if (!origin) {
                src = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${defaultDestination}&maptype=${mapType}`;
                break;
            }
            src = `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin}&destination=${destination || defaultDestination}&maptype=${mapType}&mode=${travelMode || 'driving'}`;
            break;
        case 'view':
            src = `https://www.google.com/maps/embed/v1/view?key=${apiKey}&center=${coordinates}&zoom=18&maptype=satellite`;
            break;
        case 'streetview':
            src = `https://www.google.com/maps/embed/v1/streetview?key=${apiKey}&location=${coordinates}&heading=${cardinalDirection}&pitch=0&fov=90`;
            break;
    }

    // Show the loading skeleton again whenever the map source changes
    // (mode, map type, travel mode, or route), so the map never sits as a
    // blank rectangle while the new embed loads.
    useEffect(() => {
        setLoaded(false);
    }, [src]);

    // height "100%" means fill the wrapper: 450px on mobile (where the
    // map stacks below the card) and the full row height on desktop
    // (where the wrapper stretches to match the Visit Us card).
    const wrapperHeight = height === '100%' ? { xs: 450, md: '100%' } : height;

    // Without a Maps API key the embed URL is invalid and Google shows
    // an error inside the frame, so show a friendly fallback instead:
    // the address plus a link that opens the shop in Google Maps.
    // (Placed after the hooks above: hooks must run on every render,
    // so no early return may come before them.)
    if (!apiKey) {
        return (
            <Box sx={{ position: 'relative', width: '100%', height: wrapperHeight, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'action.hover', borderRadius: 3 }}>
                <Stack spacing={1} sx={{ textAlign: 'center', p: 3, alignItems: 'center' }}>
                    <Box
                        component="img"
                        src="/favicon.svg"
                        alt="Allenhurst Cleaners logo"
                        sx={{ height: 48, width: 'auto' }}
                    />
                    <Typography variant="body1">
                        Allenhurst Cleaners — 530 Main St, Allenhurst, NJ 07711
                    </Typography>
                    <Link href="https://www.google.com/maps/search/?api=1&query=Allenhurst+Cleaners+530+Main+St+Allenhurst+NJ+07711" target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                    </Link>
                </Stack>
            </Box>
        );
    }

    return (
        <Box sx={{ position: 'relative', width: '100%', height: wrapperHeight }}>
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
