// Dependencies
import ReactGA from 'react-ga4';

// Local development hosts. GA4 must not initialize or send hits here,
// so `npm run dev` / `npm run preview` traffic stays out of the
// production property (G-FH4KH1R6KW).
// hostname for IPv6 loopback is usually '::1'; some environments
// report the bracketed form '[::1]'.
const LOCAL_DEV_HOSTS = new Set([
    'localhost',
    '127.0.0.1',
    '[::1]',
    '::1',
    '0.0.0.0',
]);

let gaInitialized = false;

const isLocalDevHost = () => {
    if (typeof window === 'undefined' || !window.location) {
        return false;
    }
    return LOCAL_DEV_HOSTS.has(window.location.hostname);
};

const canSendHits = () => gaInitialized && !isLocalDevHost();

export const initGA = () => {
    if (isLocalDevHost()) {
        return;
    }
    const googleTagId = import.meta.env.VITE_GOOGLE_TAG_ID;
    if (!googleTagId) {
        console.error('Google Tag ID is not defined in the environment variables');
        return;
    }
    // gtag's config call sends an automatic page_view on load, so
    // disable it — App.jsx already logs every view (including the
    // first) itself, and leaving it on counts the first page twice.
    ReactGA.initialize(googleTagId, { gtagOptions: { send_page_view: false } });
    gaInitialized = true;
};

export const logPageView = () => {
    if (!canSendHits()) {
        return;
    }
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search + window.location.hash });
};

export const logEvent = (category, action, label) => {
    if (!canSendHits()) {
        return;
    }
    ReactGA.event({
        category: category,
        action: action,
        label: label,
    });
};

export const logTiming = (category, variable, value, label) => {
    if (!canSendHits()) {
        return;
    }
    ReactGA.event({
        category: category,
        action: variable,
        value: value,
        label: label,
    });
};

// Assign object to a variable before exporting as module default
const Ganalytics = {
    initGA,
    logPageView,
    logEvent,
    logTiming,
};

export default Ganalytics;
