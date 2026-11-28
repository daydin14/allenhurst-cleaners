// Dependencies
import { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Box, Button, Container, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// Components
import CtaBanner from '../components/CtaBanner';
import FreeGmap from '../components/GoogleMaps/FreeGmap';
import Hero from '../components/Hero';
import ServicesGrid from '../components/ServicesGrid';
import VisitCard from '../components/VisitCard';

// Utils
import { logPageView, logTiming } from '../utils/Ganalytics';

const Home = () => {
    // Google Analytics
    useEffect(() => {
        logPageView();
        const startTime = performance.now();
        setTimeout(() => {
            const endTime = performance.now();
            const duration = endTime - startTime;
            logTiming('User Engagement', 'Time on Home Page', duration, 'Home Page');
        }, 1000);
    }, []);

    return (
        <Container>
            <Hero />

            {/* Services preview */}
            <Box sx={{ mt: 4 }}>
                <Typography variant="h4" gutterBottom sx={{ textAlign: 'center' }}>
                    Our Services
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
                    Dry cleaning, laundry, alterations and specialty care — all in one place.
                </Typography>
                <ServicesGrid />
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Button variant="outlined" size="large" component={RouterLink} to="/services">
                        See all services
                    </Button>
                </Box>
            </Box>

            {/* Visit + Map */}
            <Grid2 container spacing={3} sx={{ mt: 4 }}>
                <Grid2 size={{ xs: 12, md: 5 }}>
                    <VisitCard />
                </Grid2>
                <Grid2 size={{ xs: 12, md: 7 }}>
                    <FreeGmap />
                </Grid2>
            </Grid2>

            <CtaBanner />
        </Container>
    );
};

export default Home;
