// Dependencies
import { useEffect, useRef, useState } from 'react';

// MUI Components
import { Box, Button, Collapse, Divider, IconButton, Paper, TextField, Tooltip, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

// MUI Icons
import DirectionsIcon from '@mui/icons-material/Directions';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import DirectionsTransitIcon from '@mui/icons-material/DirectionsTransit';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MapIcon from '@mui/icons-material/Map';
import NavigationIcon from '@mui/icons-material/Navigation';
import PlaceIcon from '@mui/icons-material/Place';
import SatelliteAltIcon from '@mui/icons-material/SatelliteAlt';
import StreetviewIcon from '@mui/icons-material/Streetview';

// Utils
import { logEvent } from '../../utils/Ganalytics';
import { loadGooglePlaces } from '../../utils/loadGooglePlaces';

const MODES = [
    { id: 'directions', label: 'Directions', icon: DirectionsIcon },
    { id: 'place', label: 'Place', icon: PlaceIcon },
    { id: 'streetview', label: 'Street View', icon: StreetviewIcon },
    { id: 'view', label: 'Aerial', icon: SatelliteAltIcon },
];

const TRAVEL_MODES = [
    { id: 'driving', label: 'Driving', icon: DirectionsCarIcon },
    { id: 'walking', label: 'Walking', icon: DirectionsWalkIcon },
    { id: 'transit', label: 'Transit', icon: DirectionsTransitIcon },
];

// Theme-aware glass surface shared by the floating bar and the directions panel
const glassStyles = (theme) => ({
    backgroundColor: alpha(theme.palette.background.paper, 0.85),
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: `1px solid ${theme.palette.divider}`,
    boxShadow: theme.shadows[3],
});

const GmapEmbededToolBar = ({ setMode, mapType, toggleMapType, setOrigin, setDestination, travelMode, setTravelMode, mode, currentOrigin }) => {
    const [panelOpen, setPanelOpen] = useState(false);
    const [originInput, setOriginInput] = useState('');
    const [destinationInput, setDestinationInput] = useState('');
    const [placesReady, setPlacesReady] = useState(false);
    const originRef = useRef(null);
    const destinationRef = useRef(null);
    const placesAttached = useRef(false);

    // Address autocomplete (Places API): load the Maps JavaScript API
    // only when the visitor first opens the Route options panel, so
    // the extra script — and any Autocomplete usage — never happens
    // for visitors who never look for directions.
    useEffect(() => {
        if (!panelOpen) return undefined;
        let cancelled = false;
        loadGooglePlaces().then((ok) => {
            if (!cancelled && ok) setPlacesReady(true);
        });
        return () => {
            cancelled = true;
        };
    }, [panelOpen]);

    // Attach the classic Autocomplete widget to the two fields once the
    // Places library is loaded. It keeps the existing MUI TextFields —
    // Google renders its suggestion dropdown under the focused field —
    // and picking a suggestion fills the field with the full formatted
    // address. Restricted to US results, which is all this shop needs.
    // (The newer PlaceAutocompleteElement would replace the inputs
    // entirely, so the classic widget is the better fit here.)
    useEffect(() => {
        if (!placesReady || placesAttached.current) return undefined;
        const originEl = originRef.current;
        const destinationEl = destinationRef.current;
        if (!originEl || !destinationEl || !window.google?.maps?.places) return undefined;
        placesAttached.current = true;
        const listeners = [];
        const attach = (element, setValue) => {
            const autocomplete = new window.google.maps.places.Autocomplete(element, {
                fields: ['formatted_address'],
                componentRestrictions: { country: 'us' },
            });
            listeners.push(
                autocomplete.addListener('place_changed', () => {
                    const place = autocomplete.getPlace();
                    if (place?.formatted_address) setValue(place.formatted_address);
                })
            );
        };
        attach(originEl, setOriginInput);
        attach(destinationEl, setDestinationInput);
        return () => {
            listeners.forEach((listener) => window.google.maps.event.removeListener(listener));
        };
    }, [placesReady]);

    // Whether Google's suggestion dropdown is currently open: while it
    // is, Enter belongs to the dropdown (picking a suggestion), not to
    // the Find Directions button.
    const isAutocompleteOpen = () => {
        const dropdown = document.querySelector('.pac-container');
        return Boolean(dropdown && dropdown.offsetParent !== null);
    };

    // The map-type toggle only affects modes whose embed URL takes a maptype
    // ('view' is always satellite and 'streetview' has no map type).
    const mapTypeApplies = mode === 'place' || mode === 'directions';

    // Mode Handlers
    const handleModeClick = (nextMode) => {
        setMode(nextMode);
        if (nextMode !== 'directions') {
            setPanelOpen(false);
        }
        logEvent('GmapEmbededToolBar', 'Mode Change', `Mode: ${nextMode}`);
    };

    // Travel Mode Handlers
    const handleTravelModeClick = (nextTravelMode) => {
        setTravelMode(nextTravelMode);
        logEvent('Contact', 'Travel Mode', nextTravelMode);
    };

    // Directions Handlers — note the origin/destination text is never
    // logged: it is the visitor's own address. Only the button click
    // itself is logged, once, with no address attached.
    const handleOriginChange = (event) => {
        setOriginInput(event.target.value);
    };
    const handleDestinationChange = (event) => {
        setDestinationInput(event.target.value);
    };
    const handleFindDirections = () => {
        // A blank field reuses the origin the map already has (the
        // visitor's coordinates once location access is allowed, or
        // an address from a previous search). If there is no origin
        // at all, the map falls back to showing the shop itself
        // instead of sending Google an origin it cannot use.
        const origin = originInput.trim() === '' ? (currentOrigin || '') : originInput;
        const destination = destinationInput.trim() === '' ? 'Allenhurst+Cleaners' : destinationInput;
        setOrigin(origin);
        setDestination(destination);
        setMode('directions');
        logEvent('GmapEmbededToolBar', 'Find Directions');
    };
    const handleResetDirections = () => {
        setOriginInput('');
        setDestinationInput('');
        setOrigin('');
        setDestination('Allenhurst+Cleaners');
        setMode('directions');
        logEvent('GmapEmbededToolBar', 'Reset Directions', 'Directions reset');
    };
    const handleGetDirections = () => {
        logEvent('Contact', 'Get Directions', travelMode);
    };

    // Opens the route in the visitor's own Maps app; origin is intentionally
    // omitted so Google uses their current location.
    const getDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Allenhurst+Cleaners&travelmode=${travelMode || 'driving'}`;

    return (
        <>
            {/* Floating glass control bar docked to the bottom of the map.
                Compact and centered (never full-width) so Google's own
                corner controls — zoom bottom-right, logo/terms
                bottom-left — stay visible and clickable. On very narrow
                screens the bar leaves extra room at the sides and scrolls
                horizontally instead of covering the corners. */}
            <Box
                sx={(theme) => ({
                    position: 'absolute',
                    bottom: 12,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'fit-content',
                    maxWidth: { xs: 'calc(100% - 96px)', sm: 'calc(100% - 24px)' },
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    px: 1,
                    py: 0.5,
                    borderRadius: '999px',
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                    ...glassStyles(theme),
                })}
            >
                {MODES.map(({ id, label, icon: Icon }) => (
                    <Button
                        key={id}
                        size="small"
                        startIcon={<Icon fontSize="small" />}
                        variant={mode === id ? 'contained' : 'text'}
                        color={mode === id ? 'primary' : 'inherit'}
                        onClick={() => handleModeClick(id)}
                        aria-pressed={mode === id}
                        sx={{ flexShrink: 0, whiteSpace: 'nowrap', borderRadius: '999px', px: 1.5 }}
                    >
                        {label}
                    </Button>
                ))}
                {mapTypeApplies && (
                    <>
                        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 1 }} />
                        <Tooltip title={mapType === 'satellite' ? 'Switch to map view' : 'Switch to satellite view'}>
                            <IconButton
                                size="small"
                                onClick={toggleMapType}
                                aria-pressed={mapType === 'satellite'}
                                aria-label={mapType === 'satellite' ? 'Switch to map view' : 'Switch to satellite view'}
                                sx={{ flexShrink: 0 }}
                            >
                                {mapType === 'satellite' ? <MapIcon /> : <SatelliteAltIcon />}
                            </IconButton>
                        </Tooltip>
                    </>
                )}
                {mode === 'directions' && (
                    <>
                        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 1 }} />
                        <Button
                            size="small"
                            endIcon={panelOpen ? <ExpandMoreIcon /> : <ExpandLessIcon />}
                            onClick={() => setPanelOpen((open) => !open)}
                            aria-expanded={panelOpen}
                            sx={{ flexShrink: 0, whiteSpace: 'nowrap', borderRadius: '999px', px: 1.5 }}
                        >
                            Route options
                        </Button>
                    </>
                )}
            </Box>

            {/* Expandable directions panel (directions mode only, collapsed
                by default). Anchored above the docked bar so it opens
                upward from it, centered the same way. */}
            <Collapse
                in={mode === 'directions' && panelOpen}
                sx={{ position: 'absolute', bottom: 64, left: '50%', transform: 'translateX(-50%)', width: 'min(480px, calc(100% - 24px))', zIndex: 2 }}
            >
                <Paper
                    sx={(theme) => ({
                        p: 2,
                        borderRadius: 4,
                        maxWidth: 480,
                        ...glassStyles(theme),
                    })}
                >
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                        How are you getting here?
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        {TRAVEL_MODES.map(({ id, label, icon: Icon }) => (
                            <Button
                                key={id}
                                size="small"
                                startIcon={<Icon fontSize="small" />}
                                variant={travelMode === id ? 'contained' : 'outlined'}
                                onClick={() => handleTravelModeClick(id)}
                                aria-pressed={travelMode === id}
                                sx={{ borderRadius: '999px' }}
                            >
                                {label}
                            </Button>
                        ))}
                    </Box>
                    <TextField
                        label="Origin"
                        variant="outlined"
                        size="small"
                        fullWidth
                        value={originInput}
                        inputRef={originRef}
                        onChange={handleOriginChange}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !isAutocompleteOpen()) {
                                handleFindDirections();
                            }
                        }}
                        placeholder="Current location"
                        sx={{ mb: 1.5 }}
                    />
                    <TextField
                        label="Destination"
                        variant="outlined"
                        size="small"
                        fullWidth
                        value={destinationInput}
                        inputRef={destinationRef}
                        onChange={handleDestinationChange}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !isAutocompleteOpen()) {
                                handleFindDirections();
                            }
                        }}
                        placeholder="Allenhurst Cleaners"
                        sx={{ mb: 2 }}
                    />
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                        <Button variant="outlined" size="small" onClick={handleFindDirections}>
                            Find Directions
                        </Button>
                        <Button size="small" onClick={handleResetDirections}>
                            Reset
                        </Button>
                        <Button
                            variant="contained"
                            size="small"
                            component="a"
                            href={getDirectionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            startIcon={<NavigationIcon />}
                            onClick={handleGetDirections}
                            sx={{ ml: 'auto' }}
                        >
                            Get Directions
                        </Button>
                    </Box>
                </Paper>
            </Collapse>
        </>
    );
};

export default GmapEmbededToolBar;
