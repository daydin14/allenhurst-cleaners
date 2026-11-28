// Dependencies
import { useEffect } from 'react';

// MUI Components
import { Container, Paper, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// Components
import ContactForm from '../components/ContactForm';
import VisitCard from '../components/VisitCard';

// Utils
import { logPageView, logTiming } from '../utils/Ganalytics';

const Contact = () => {
    // Google Analytics
    useEffect(() => {
        logPageView();
        const startTime = performance.now();
        setTimeout(() => {
            const endTime = performance.now();
            const duration = endTime - startTime;
            logTiming('User Engagement', 'Time on Contact Page', duration, 'Contact Page');
        }, 1000);
    }, []);

    return (
        <Container>
            {/* Header */}
            <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
                Contact Us!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
                Questions about a service, an alteration, or your order? Send us a message or stop by the shop.
            </Typography>

            <Grid2 container spacing={3} alignItems="stretch">
                {/* Visit info: address, phone, email, hours, payment */}
                <Grid2 size={{ xs: 12, md: 5 }}>
                    <VisitCard />
                </Grid2>

                {/* Contact Form */}
                <Grid2 size={{ xs: 12, md: 7 }}>
                    <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, height: '100%', borderRadius: 3 }}>
                        <ContactForm />
                    </Paper>
                </Grid2>
            </Grid2>
        </Container>
    );
};

export default Contact;
