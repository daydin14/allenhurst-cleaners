// Dependencies
import { useState } from 'react';

// MUI Components
import { Accordion, AccordionDetails, AccordionSummary, Avatar, Box, Button, Card, CardActions, CardContent, Collapse, Typography } from '@mui/material';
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

// The first entry in ServiceDetails is a placeholder ("Select a service
// above for more details"), not a real service.
export const services = ServiceDetails.filter((service) => service.title.trim() !== 'Services:');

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

// Short description: the first sentence(s) of the existing description,
// trimmed to ~200 characters without inventing new facts.
function shortDescription(description) {
  const sentences = description.match(/[^.!?]+[.!?]+/g) || [description];
  let text = '';
  sentences.forEach((sentence) => {
    if (text.length + sentence.trim().length <= 200) text += `${sentence.trim()} `;
  });
  text = text.trim() || description.slice(0, 200);
  return text.length < description.length ? `${text}…` : text;
}

function ServiceCard({ service, detailed }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = serviceIcons[service.title] || DryCleaningIcon;
  const full = detailed || expanded;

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
          {full ? service.description : shortDescription(service.description)}
        </Typography>
        {detailed ? null : (
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {service.description}
            </Typography>
          </Collapse>
        )}
      </CardContent>
      {/* Detailed mode has no actions row (the "Ask about" button was removed);
          non-detailed mode keeps the Read more toggle. */}
      {detailed ? null : (
        <CardActions>
          <Button
            size="small"
            onClick={() => {
              setExpanded((current) => !current);
              logEvent('ServicesGrid', 'Toggle Details', service.title);
            }}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'Read more'}
          </Button>
        </CardActions>
      )}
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

// Grid of service cards. `detailed` shows the full existing description
// on every card (Services page); otherwise cards show a trimmed
// description with a Read more toggle (Home page).
const ServicesGrid = ({ detailed = false }) => {
  // Below the sm breakpoint the grid would be a single column of nine
  // tall cards, so show the compact accordion list instead. Desktop
  // keeps the card grid exactly as before.
  const isMobile = useIsMobile(600);

  if (isMobile) {
    return (
      <Box>
        {services.map((service) => (
          <ServiceAccordion key={service.title} service={service} />
        ))}
      </Box>
    );
  }

  return (
    <Grid2 container spacing={2}>
      {services.map((service) => (
        <Grid2 key={service.title} size={{ xs: 12, sm: 6, md: 4 }}>
          <ServiceCard service={service} detailed={detailed} />
        </Grid2>
      ))}
    </Grid2>
  );
};

export default ServicesGrid;
