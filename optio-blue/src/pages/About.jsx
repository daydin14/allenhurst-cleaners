// Dependencies
import { Container } from '@mui/material';

// Components
import AboutSection from '../components/AboutSection';

// The About page: renders the shared About content (see AboutSection),
// which is the single source for the "Who We Are" / "What We Do" /
// "What Can We Provide" copy — it is not duplicated here.
const About = () => (
    <Container>
        <AboutSection />
    </Container>
);

export default About;
