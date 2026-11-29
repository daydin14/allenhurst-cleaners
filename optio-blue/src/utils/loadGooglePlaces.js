// Lazily loads the Google Maps JavaScript API (Places library) the
// first time it is needed, and caches the result so the script is only
// ever added once. Returns a promise that resolves to true when
// `google.maps.places` is available, or false when there is no API key
// (autocomplete then simply stays off and the fields keep working as
// plain text inputs).
//
// The script is loaded on demand — only when the visitor opens the
// Route options panel — so most visitors never trigger a Dynamic Maps
// load or an Autocomplete request at all.

let placesPromise = null;

export const loadGooglePlaces = () => {
    if (placesPromise) return placesPromise;

    placesPromise = new Promise((resolve) => {
        const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
        if (!apiKey) {
            resolve(false);
            return;
        }
        if (window.google?.maps?.places) {
            resolve(true);
            return;
        }
        const callbackName = '__allenhurstMapsLoaded';
        window[callbackName] = () => {
            delete window[callbackName];
            resolve(Boolean(window.google?.maps?.places));
        };
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&loading=async&callback=${callbackName}`;
        script.async = true;
        script.onerror = () => {
            delete window[callbackName];
            resolve(false);
        };
        document.head.appendChild(script);
    });

    return placesPromise;
};
