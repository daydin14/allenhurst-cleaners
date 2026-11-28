// Dependencies
import { useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';

// Styles
import './assets/styles/App.css';

// MUI Components
import { CssBaseline, Container, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Routes from './Routes';
import SidePanel from './components/SidePanel';

// Contexts
import { SidePanelProvider } from './contexts/SidePanelContext';
import { ThemeContextProvider } from './contexts/ThemeContext';

// Utils
import { logPageView } from './utils/Ganalytics';

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    logPageView();
  }, [location]);

  return (
    <>
      <CssBaseline />
      <SidePanelProvider>
        <ThemedAppContent />
      </SidePanelProvider>
    </>
  );
}

function App() {
  return (
    <ThemeContextProvider>
      {/*
        basename follows Vite's base (import.meta.env.BASE_URL): '/'
        for Netlify production, '/allenhurst-cleaners/' for the
        GitHub Pages dev build (npm run build -- --base=/allenhurst-cleaners/).
      */}
      <Router basename={import.meta.env.BASE_URL}>
        <AppContent />
      </Router>
    </ThemeContextProvider>
  );
}

function ThemedAppContent() {
  const theme = useTheme();

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: theme.palette.background.default,
      color: theme.palette.text.primary,
    }}>
      <Header />
      <SidePanel />
      <Container maxWidth="xl" sx={{
        flexGrow: 1,
      }}>
        <Routes />
      </Container>
      <Footer />
    </Box>
  );
}

export default App;