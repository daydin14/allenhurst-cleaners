// Dependencies
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// MUI Components
import { Box, Container } from '@mui/material';

// Components
import AboutSection from '../components/AboutSection';

// Assets
import hangerPhoto from '../assets/hangerPhoto';

// The About page: renders the shared About content (see AboutSection),
// which is the single source for the "Who We Are" / "What We Do" /
// "What Can We Provide" copy — it is not duplicated here. The hanger
// cover photo sits centered above it as the featured brand image.
const About = () => {
    const location = useLocation();

    // Scroll to the section named by the URL hash (e.g. /about#who from
    // the nav). With no hash, go to the top.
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
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, mb: 2 }}>
            <Box
                component="img"
                src={hangerPhoto}
                alt="Allenhurst Dry Cleaners hanger cover"
                sx={{
                    width: '100%',
                    maxWidth: 480,
                    height: 'auto',
                    borderRadius: 2,
                    boxShadow: 3,
                }}
            />
        </Box>
        <AboutSection />
    </Container>
    );
};

export default About;
