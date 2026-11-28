// MUI Components
import { Box, Chip, Divider, Link, List, ListItem, ListItemText, Paper, Stack, Typography } from '@mui/material';

// Constants
import ContactDetails from '../constants/ContactDetails';
import HoursOfOperation from '../constants/HoursOfOperation';

// Hours, address, phone and payment info — all from the existing
// constants and the Home page copy. No hours, prices or payment
// methods have been added or changed.
const paymentMethods = ['Amex', 'Apple Pay', 'Cash', 'Checks', 'Credit and Debit Cards'];

const VisitCard = () => (
  <Paper elevation={3} sx={{ p: 3, height: '100%', borderRadius: 3 }}>
    <Typography variant="h5" gutterBottom>
      Visit Us
    </Typography>
    <Typography variant="body1">
      {ContactDetails.address}
    </Typography>
    <Typography variant="body1" sx={{ mb: 2 }}>
      Phone:{' '}
      <Link href={`tel:${ContactDetails.phone}`}>{ContactDetails.phone}</Link>
      {' · '}
      <Link href={`mailto:${ContactDetails.email}`}>{ContactDetails.email}</Link>
    </Typography>

    <Divider sx={{ my: 2 }} />
    <Typography variant="h6" gutterBottom>
      Hours of Operation
    </Typography>
    <List dense disablePadding>
      {HoursOfOperation.map((day) => (
        <ListItem key={day.day} disableGutters sx={{ py: 0.25 }}>
          <ListItemText primary={day.day} />
          <Typography variant="body2" sx={{ textAlign: 'right' }}>{day.hours}</Typography>
        </ListItem>
      ))}
    </List>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
      Alterations: Monday–Saturday, 10:00 AM – 3:00 PM
      <br />
      <i>Subject to seasonal changes</i>
    </Typography>

    <Divider sx={{ my: 2 }} />
    <Typography variant="body2" gutterBottom>
      Minimum $10 for card purchases
    </Typography>
    <Typography variant="body2" color="text.secondary" gutterBottom>
      We accept:
    </Typography>
    <Box>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {paymentMethods.map((method) => (
          <Chip key={method} label={method} size="small" variant="outlined" />
        ))}
      </Stack>
    </Box>
  </Paper>
);

export default VisitCard;
