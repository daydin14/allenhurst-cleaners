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
});
