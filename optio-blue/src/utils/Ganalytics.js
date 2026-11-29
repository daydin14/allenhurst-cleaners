// Dependencies
import ReactGA from 'react-ga4';

export const initGA = () => {
    const googleTagId = import.meta.env.VITE_GOOGLE_TAG_ID;
    if (!googleTagId) {
        console.error('Google Tag ID is not defined in the environment variables');
        return;
    }
    // gtag's config call sends an automatic page_view on load, so
    // disable it — App.jsx already logs every view (including the
    // first) itself, and leaving it on counts the first page twice.
    ReactGA.initialize(googleTagId, { gtagOptions: { send_page_view: false } });
};

export const logPageView = () => {
    ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search + window.location.hash });
};

export const logEvent = (category, action, label) => {
    ReactGA.event({
        category: category,
        action: action,
        label: label,
    });
};

export const logTiming = (category, variable, value, label) => {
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