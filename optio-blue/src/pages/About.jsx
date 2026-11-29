// Dependencies
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// MUI Components
import { Container } from '@mui/material';

// Components
import AboutSection from '../components/AboutSection';

// The About page: renders the shared About content (see AboutSection),
// which is the single source for the "Who We Are" / "What We Do"
// copy — it is not duplicated here. The hanger cover photo lives
// inside the "Who We Are" section.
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
        <AboutSection />
    </Container>
    );
};

export default About;
