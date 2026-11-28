// Dependencies
import { useState, useEffect } from 'react';

// MUI Components
import { Box, Container, FormControlLabel, Paper, Switch, Typography } from '@mui/material';

// Components
import CtaBanner from '../components/CtaBanner';
import ServicesGrid, { services } from '../components/ServicesGrid';

// Utils
import { logPageView, logTiming, logEvent } from '../utils/Ganalytics';

const Services = () => {
    const [isListView, setIsListView] = useState(false);

    const handleViewChange = () => {
        setIsListView(!isListView);
        logEvent('Services', 'Change View', isListView ? 'Grid View' : 'List View');
    };

    useEffect(() => {
        // Google Analytics
        logPageView();
        const startTime = performance.now();
        setTimeout(() => {
            const endTime = performance.now();
            const duration = endTime - startTime;
            logTiming('User Engagement', 'Time on Services Page', duration, 'Services Page');
        }, 1000);
    }, []);

    return (
        <Container>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ marginBottom: 2, flexWrap: 'wrap' }}>
                <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
                    Services
                </Typography>
                <FormControlLabel
                    control={<Switch checked={isListView} onChange={handleViewChange} />}
                    label={isListView ? 'List View' : 'Grid View'}
                />
            </Box>

            {/* List View */}
            {isListView ? (
                services.map((service) => (
                    <Paper key={service.title} elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
                        <Typography variant="h5">{service.title}</Typography>
                        <Typography>{service.description}</Typography>
                    </Paper>
                ))
            ) : (
                // Grid View (replaces the old tab panel; every card shows
                // the full existing description)
                <ServicesGrid detailed />
            )}

            <CtaBanner />
        </Container>
    );
};

export default Services;
