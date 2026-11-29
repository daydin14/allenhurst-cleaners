// Dependencies
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// Components
import HeroCarousel from './HeroCarousel';

// Constants
import ContactDetails from '../constants/ContactDetails';

// Utils
import { logEvent } from '../utils/Ganalytics';

const Hero = () => (
  <Paper
    elevation={3}
    sx={{
      mt: 5,
      mb: 3,
      p: { xs: 2, sm: 3, md: 4 },
      borderRadius: 3,
      overflow: 'hidden',
    }}
  >
    <Grid2 container spacing={3} alignItems="center">
      <Grid2 size={{ xs: 12, md: 6 }} sx={{ position: 'relative' }}>
        {/* Decorative shield watermark behind the headline — faint ghost
            of the logo lockup (shield + "EST. 1981"); empty alt +
            aria-hidden because it is purely decorative and the logo
            already appears in the header. */}
        <Box
          component="img"
          src="/watermark.svg"
          alt=""
          aria-hidden="true"
          className="hero-watermark"
          sx={{
            position: 'absolute',
            top: -16,
            right: -8,
            width: { xs: 200, md: 260 },
            height: 'auto',
            opacity: 0.07,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
          Serving Allenhurst since 1981
        </Typography>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mt: 1, fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' } }}>
          Allenhurst Cleaners
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 1, mb: 2, fontWeight: 400 }}>
          A cornerstone of the Allenhurst community since 1981 — dry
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
            onClick={() => logEvent('Contact', 'Phone Tap', 'Hero')}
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
        </Box>
      </Grid2>
      <Grid2 size={{ xs: 12, md: 6 }}>
        <HeroCarousel />
      </Grid2>
    </Grid2>
  </Paper>
);

export default Hero;
