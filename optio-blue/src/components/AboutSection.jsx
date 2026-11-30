// Dependencies

// MUI Components
import { Box, Card, Divider, Link, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

// MUI Icons
import AccessibleIcon from '@mui/icons-material/Accessible';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import DryCleaningIcon from '@mui/icons-material/DryCleaning';
import EmailIcon from '@mui/icons-material/Email';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import StorefrontIcon from '@mui/icons-material/Storefront';

// Assets
import hangerPhoto from '../assets/hangerPhoto';

// Constants
import ContactDetails from '../constants/ContactDetails';
import HoursOfOperation from '../constants/HoursOfOperation';

// Utils
import { logEvent } from '../utils/Ganalytics';

// The About content, shared by the About page (see pages/About.jsx).
// The "Who We Are" / "What We Do" copy is verbatim from the former
// About page — nothing rewritten, nothing added. The "Where to Find Us"
// block is built only from the existing ContactDetails and
// HoursOfOperation constants. The layout here is component-driven
// (icon-chip section headers, Cards, icon rows and lists); only the
// presentation changed, not the words. The hanger cover photo lives
// inside the "Who We Are" card, beside the text on desktop and above
// it on mobile.

// Soft circular chip holding a theme-colored icon
const IconChip = ({ children, size = 48 }) => (
    <Box
        sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: size,
            height: size,
            borderRadius: '50%',
            flexShrink: 0,
            backgroundColor: alpha(theme.palette.primary.main, 0.12),
            color: theme.palette.primary.main,
        })}
    >
        {children}
    </Box>
);

// Left-aligned section header: icon chip + heading
const SectionHeader = ({ icon, title }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2, mb: 2, px: 1 }}>
        <IconChip>{icon}</IconChip>
        <Typography variant="h4">{title}</Typography>
    </Box>
);

// "What We Do" as a list: each item's bold lead-in is the first phrase
// of its original paragraph, followed by the rest of that paragraph
// verbatim — no wording added or changed.
const WHAT_WE_DO_ITEMS = [
    {
        icon: <LocalLaundryServiceIcon />,
        lead: 'Laundry Services for Men’s Button-Down Shirts:',
        text: ' We offer specialized laundry services exclusively for men’s button-down shirts. Each shirt is machine washed using high-quality detergents that effectively remove stains and odors while preserving the fabric’s integrity. After washing, the shirts are machine pressed to achieve a crisp and polished appearance. Our typical turnaround time for this service is two to three days, ensuring your shirts are ready when you need them.',
    },
    {
        icon: <ContentCutIcon />,
        lead: 'Tailoring Services:',
        text: ' Our expert tailoring services cater to a wide range of clothing and textile materials. Whether you need hemming, letting out or lengthening, adjusting side seams, sleeves, tapering, waist adjustments, cuffs or removal of cuffs, or even adding bra cups, our skilled tailors can handle it all. We ensure that your garments fit perfectly and look their best.',
    },
    {
        icon: <Inventory2Icon />,
        lead: 'Packaging and Protection:',
        text: ' Every order is meticulously packaged in travel-safe blue plastic wrap to protect your clothes from the elements when leaving the store. This packaging also guards against dust buildup and potential moth damage in closets, keeping your garments in pristine condition. Additionally, the bags help maintain the pressing of clothes during travel. For those looking to declutter, we offer hanger recycling services as well.',
    },
    {
        icon: <AutoAwesomeIcon />,
        lead: 'Specialty Services:',
        text: ' We also provide specialized cleaning services for leather, fur, and bridal garments. Our leather cleaning process uses natural or synthetic substances to remove dirt and grime, while our fur cleaning service conditions the leather and frees the fur of dust particles, enhancing its longevity and sheen. Our bridal gown preservation service employs special cleaning and packaging techniques to ensure your wedding dress remains a cherished keepsake. For the most up-to-date details on these services and their turnaround times, please inquire in-store.',
    },
];

const AboutSection = () => (
    <>
        {/* Who We Are */}
        <Box component="section" id="who" sx={{ mb: 5 }}>
            <SectionHeader icon={<StorefrontIcon />} title="Who We Are:" />
            <Card elevation={2} sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: 'center' }}>
                    <Box
                        component="img"
                        src={hangerPhoto}
                        alt="Allenhurst Dry Cleaners hanger cover"
                        sx={{
                            width: '100%',
                            maxWidth: 320,
                            height: 'auto',
                            flexShrink: 0,
                            borderRadius: 2,
                            boxShadow: 2,
                        }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body1" sx={{ mb: 2 }}>
                            Located in the heart of Allenhurst, NJ, Allenhurst Dry Cleaners has been a cornerstone of the community since 1981 — 45 years and counting. What began as a simple storefront for basic dry cleaning has evolved into a comprehensive multi-service production plant.
                        </Typography>
                        <Typography variant="body1">
                            Our commitment to excellence is reflected in our use of 100% organic solvents, ensuring a deep and thorough cleaning that revitalizes both old and new fabrics, textiles, and clothing. We pride ourselves on our rich history and our dedication to providing top-notch services to our valued customers.
                        </Typography>
                    </Box>
                </Box>
            </Card>
        </Box>

        {/* What We Do */}
        <Box component="section" id="what" sx={{ mb: 5 }}>
            <SectionHeader icon={<DryCleaningIcon />} title="What We Do:" />
            <Card elevation={2} sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}>
                <Typography variant="body1" sx={{ mb: 3 }}>
                    At Allenhurst Dry Cleaners, we specialize in a variety of services tailored to meet your needs:
                </Typography>
                <Stack spacing={2.5}>
                    {WHAT_WE_DO_ITEMS.map((item) => (
                        <Box key={item.lead} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                            <IconChip size={40}>{item.icon}</IconChip>
                            <Typography variant="body1">
                                <Box component="span" sx={{ fontWeight: 700 }}>
                                    {item.lead}
                                </Box>
                                {item.text}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </Card>
        </Box>

        {/* Where to Find Us */}
        <Box component="section" id="where" sx={{ mb: 5 }}>
            <SectionHeader icon={<LocationOnIcon />} title="Where to Find Us:" />
            <Card elevation={2} sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}>
                <Stack spacing={1.5} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <LocationOnIcon color="primary" />
                        <Typography variant="body1">
                            {ContactDetails.address}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <PhoneIcon color="primary" />
                        <Link href={`tel:${ContactDetails.phone}`} onClick={() => logEvent('Contact', 'Phone Tap', 'About')}>{ContactDetails.phone}</Link>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                        <EmailIcon color="primary" />
                        <Link href={`mailto:${ContactDetails.email}`} onClick={() => logEvent('Contact', 'Email Tap', 'About')}>{ContactDetails.email}</Link>
                    </Box>
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 1 }}>
                    <AccessTimeIcon color="primary" />
                    <Typography variant="h6">
                        Hours of Operation
                    </Typography>
                </Box>
                <List dense disablePadding>
                    {HoursOfOperation.map((day) => (
                        <ListItem key={day.day} disableGutters sx={{ py: 0.25 }}>
                            <ListItemText primary={day.day} />
                            <Typography variant="body2" sx={{ textAlign: 'right' }}>{day.hours}</Typography>
                        </ListItem>
                    ))}
                </List>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    Alterations: Monday–Saturday, 10:00 AM – 3:00 PM
                    <br />
                    <i>Subject to seasonal changes</i>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5 }}>
                    <AccessibleIcon fontSize="small" color="primary" />
                    Wheelchair accessible · Free parking lot
                </Typography>
            </Card>
        </Box>
    </>
);

export default AboutSection;
