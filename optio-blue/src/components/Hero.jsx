// Dependencies
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// Carousel Styles and Component
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { Carousel } from 'react-responsive-carousel';

// Constants
import ContactDetails from '../constants/ContactDetails';

// Utils
import images from '../utils/ImportImages';
import { logEvent } from '../utils/Ganalytics';

const carouselImages = Object.values(images);

const Hero = () => (
  <Paper
    elevation={3}
    sx={{
      mt: 2,
      mb: 3,
      p: { xs: 2, sm: 3, md: 4 },
      borderRadius: 3,
      overflow: 'hidden',
    }}
  >
    <Grid2 container spacing={3} alignItems="center">
      <Grid2 size={{ xs: 12, md: 6 }}>
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
          Your local dry cleaners
        </Typography>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mt: 1, fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
          Allenhurst Cleaners
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 1, mb: 2, fontWeight: 400 }}>
          A cornerstone of the Allenhurst community for over 40 years — dry
          cleaning, laundry, alterations and specialty care, all under one roof.
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
          <Chip label={ContactDetails.address} variant="outlined" />
          <Chip
            label={ContactDetails.phone}
            variant="outlined"
            component="a"
            href={`tel:${ContactDetails.phone}`}
            clickable
          />
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/services"
            onClick={() => logEvent('Hero', 'CTA Click', 'View Services')}
          >
            View Services
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={RouterLink}
            to="/contact"
            onClick={() => logEvent('Hero', 'CTA Click', 'Contact Us')}
          >
            Contact Us
          </Button>
        </Stack>
      </Grid2>
      <Grid2 size={{ xs: 12, md: 6 }}>
        <Box sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Carousel showThumbs={false} emulateTouch autoPlay infiniteLoop showStatus={false}>
            {carouselImages.map((src, index) => (
              <div key={index}>
                <img
                  className="carousel-image"
                  src={src}
                  alt={`Allenhurst Cleaners store — slide ${index + 1}`}
                  style={{ maxHeight: 380, objectFit: 'cover', width: '100%' }}
                />
              </div>
            ))}
          </Carousel>
        </Box>
      </Grid2>
    </Grid2>
  </Paper>
);

export default Hero;
