// Dependencies
import { Box, Container } from '@mui/material';

// Components
import AboutSection from '../components/AboutSection';

// Assets
import hangerPhoto from '../assets/hangerPhoto';

// The About page: renders the shared About content (see AboutSection),
// which is the single source for the "Who We Are" / "What We Do" /
// "What Can We Provide" copy — it is not duplicated here. The hanger
// cover photo sits centered above it as the featured brand image.
const About = () => (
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

export default About;
