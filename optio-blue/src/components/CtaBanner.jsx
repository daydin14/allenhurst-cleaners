// Dependencies
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Box, Button, Paper, Typography } from '@mui/material';

// Utils
import { logEvent } from '../utils/Ganalytics';

const CtaBanner = () => (
  <Paper
    elevation={3}
    sx={{
      mt: 3,
      mb: 2,
      p: { xs: 3, sm: 4 },
      borderRadius: 3,
      textAlign: 'center',
      background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
      color: (theme) => theme.palette.primary.contrastText,
    }}
  >
    <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }} gutterBottom>
      Ready for pickup? Get in touch
    </Typography>
    <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
      Questions about a service, an alteration, or your order? Send us a message — we&apos;ll get back to you.
    </Typography>
    <Box>
      <Button
        variant="contained"
        color="secondary"
        size="large"
        component={RouterLink}
        to="/contact"
        onClick={() => logEvent('CtaBanner', 'CTA Click', 'Contact Us')}
        sx={{ backgroundColor: 'background.paper', color: 'text.primary', '&:hover': { backgroundColor: 'background.default' } }}
      >
        Contact Us
      </Button>
    </Box>
  </Paper>
);

export default CtaBanner;
