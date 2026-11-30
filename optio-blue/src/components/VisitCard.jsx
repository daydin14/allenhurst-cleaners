// MUI Components
import { Divider, Link, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';

// MUI Icons
import AccessibleIcon from '@mui/icons-material/Accessible';
import CreditCard from '@mui/icons-material/CreditCard';
import ScheduleIcon from '@mui/icons-material/Schedule';

// Utils
import { logEvent } from '../utils/Ganalytics';

// Constants
import ContactDetails from '../constants/ContactDetails';
import HoursOfOperation from '../constants/HoursOfOperation';

// Hours, address and phone info — all from the existing constants and
// the Home page copy. No hours or prices have been added or changed.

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
      <Link href={`tel:${ContactDetails.phone}`} onClick={() => logEvent('Contact', 'Phone Tap', 'Visit Us')}>{ContactDetails.phone}</Link>
      {' · '}
      <Link href={`mailto:${ContactDetails.email}`} onClick={() => logEvent('Contact', 'Email Tap', 'Visit Us')}>{ContactDetails.email}</Link>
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
    {/* The card minimum is the only payment detail that changes
        anyone's behavior, so it stays as a single quiet line — the
        "We accept" method chips were dropped. */}
    <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <CreditCard fontSize="small" />
      Minimum $10 for card purchases
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
      <AccessibleIcon fontSize="small" />
      Wheelchair accessible · Free parking lot
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
      <ScheduleIcon fontSize="small" />
      Same-day service is sometimes available depending on workload — call ahead to check
    </Typography>
  </Paper>
);

export default VisitCard;
