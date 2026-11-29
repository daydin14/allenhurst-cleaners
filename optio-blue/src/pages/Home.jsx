// Dependencies
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// MUI Components
import { Box, Container, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// Components
import ContactForm from '../components/ContactForm';
import FreeGmap from '../components/GoogleMaps/FreeGmap';
import Hero from '../components/Hero';
import ServicesGrid from '../components/ServicesGrid';
import VisitCard from '../components/VisitCard';

// Utils
import { logTiming } from '../utils/Ganalytics';

const Home = () => {
    const location = useLocation();

    // Google Analytics
    useEffect(() => {
        const startTime = performance.now();
        setTimeout(() => {
            const endTime = performance.now();
            const duration = endTime - startTime;
            logTiming('User Engagement', 'Time on Home Page', duration, 'Home Page');
        }, 1000);
    }, []);

    // Scroll to the section named by the URL hash (e.g. /#services from
    // the nav or from an old /services link). With no hash, go to the top.
    useEffect(() => {
        if (!location.hash) {
            window.scrollTo(0, 0);
            return;
        }
        const node = document.getElementById(location.hash.slice(1));
        if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [location.hash, location.pathname]);

    return (
        <Container>
            {/* Home */}
            <section id="home">
                <Hero />
            </section>

            {/* Services */}
            <section id="services">
                <Box sx={{ mt: 4 }}>
                    <Typography variant="h4" gutterBottom sx={{ textAlign: 'center' }}>
                        Our Services
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
                        Dry cleaning, laundry, alterations and specialty care — all in one place.
                    </Typography>
                    <ServicesGrid />
                </Box>
            </section>

            {/* Visit + Contact — mb keeps a clear gap above the footer
                even with the contact form hidden. */}
            <Box component="section" id="visit" sx={{ mb: 6 }}>
                <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
                    Contact Us!
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
                    Questions about a service, an alteration, or your order? Give us a call or stop by the shop.
                </Typography>

                <Grid2 container spacing={3} alignItems="stretch">
                    <Grid2 size={{ xs: 12, md: 5 }}>
                        <VisitCard />
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 7 }}>
                        <FreeGmap />
                    </Grid2>
                </Grid2>

                <Grid2 container spacing={3} sx={{ mt: 3, mb: 2 }}>
                    <Grid2 size={{ xs: 12 }}>
                        {/* ContactForm renders its own Paper card (form and
                            success states); no wrapper here, or the form
                            would sit in a card inside a card. */}
                        <ContactForm />
                    </Grid2>
                </Grid2>
            </Box>
        </Container>
    );
};

export default Home;
