// Dependencies

// MUI Components
import { Accordion, AccordionDetails, AccordionSummary, Avatar, Box, Card, CardContent, Typography } from '@mui/material';
import { Grid2 } from '@mui/material';

// MUI Icons
import BlindsIcon from '@mui/icons-material/Blinds';
import CheckroomIcon from '@mui/icons-material/Checkroom';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import DryCleaningIcon from '@mui/icons-material/DryCleaning';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import IronIcon from '@mui/icons-material/Iron';
import KingBedIcon from '@mui/icons-material/KingBed';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import PetsIcon from '@mui/icons-material/Pets';

// Hooks
import useIsMobile from '../hooks/useIsMobile';

// Constants
import ServiceDetails from '../constants/ServiceDetails';

// Utils
import { logEvent } from '../utils/Ganalytics';

const serviceIcons = {
  'Dry Cleaning': DryCleaningIcon,
  Laundry: LocalLaundryServiceIcon,
  Alterations: ContentCutIcon,
  Pressing: IronIcon,
  Leather: CheckroomIcon,
  Fur: PetsIcon,
  Bridal: FavoriteIcon,
  Drapes: BlindsIcon,
  'Table & Bedding': KingBedIcon,
};

function ServiceCard({ service }) {
  const Icon = serviceIcons[service.title] || DryCleaningIcon;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3 }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <Icon />
          </Avatar>
          <Typography variant="h6" component="h3">{service.title}</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {service.description}
        </Typography>
      </CardContent>
    </Card>
  );
}

// One service as an accordion row (mobile): icon + title, tap to
// expand the full existing description. Same service, same words as
// the desktop card — just a compact row instead of a tall card.
function ServiceAccordion({ service }) {
  const Icon = serviceIcons[service.title] || DryCleaningIcon;

  return (
    <Accordion
      disableGutters
      sx={{ borderRadius: 3, mb: 1, '&:before': { display: 'none' } }}
      onChange={(_, expanded) => {
        if (expanded) logEvent('ServicesGrid', 'Toggle Details', service.title);
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            <Icon />
          </Avatar>
          <Typography variant="h6" component="h3">{service.title}</Typography>
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        <Typography variant="body2" color="text.secondary">
          {service.description}
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
}

// Grid of service cards on desktop (each card shows the full existing
// description), accordion list on mobile. There is no trimmed/Read-more
// mode anymore — the only caller renders the full descriptions.
const ServicesGrid = () => {
  // Below the sm breakpoint the grid would be a single column of nine
  // tall cards, so show the compact accordion list instead. Desktop
  // keeps the card grid exactly as before.
  const isMobile = useIsMobile(600);

  if (isMobile) {
    return (
      <Box>
        {ServiceDetails.map((service) => (
          <ServiceAccordion key={service.title} service={service} />
        ))}
      </Box>
    );
  }

  return (
    <Grid2 container spacing={2}>
      {ServiceDetails.map((service) => (
        <Grid2 key={service.title} size={{ xs: 12, sm: 6, md: 4 }}>
          <ServiceCard service={service} />
        </Grid2>
      ))}
    </Grid2>
  );
};

export default ServicesGrid;
