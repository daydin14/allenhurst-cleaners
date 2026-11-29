// Dependencies
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

// Components
import App from './App';

// Utilities
import { initGA } from './utils/Ganalytics';

// Initialize Google Analytics
initGA();

// Pageviews are logged in exactly one place: App.jsx, on every
// location change (including hash navigation). Logging here too would
// count the first Home view twice.

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
