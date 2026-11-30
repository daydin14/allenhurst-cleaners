import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base '/' is correct for Netlify production
// (https://allenhurstcleaners.netlify.app/).
// For the GitHub Pages dev deployment
// (https://daydin14.github.io/allenhurst-cleaners/), build with:
//   npm run build -- --base=/allenhurst-cleaners/
// which also sets the React Router basename (see src/App.jsx).
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    port: 3000,
  },
  // Preview on the same port as dev, so the Maps API key's
  // http://localhost:3000/* referrer covers `npm run preview` too.
  preview: {
    port: 3000,
  },
});
