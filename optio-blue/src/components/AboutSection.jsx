// Components
import Tile from './Tile';

// MUI Components
import { Paper, Typography, Grid2, Box, Divider, Link, List, ListItem, ListItemText } from '@mui/material';

// Constants
import AboutTileDetails from '../constants/AboutTileDetails';
import ContactDetails from '../constants/ContactDetails';
import HoursOfOperation from '../constants/HoursOfOperation';

// The About content, shared by the About page (see pages/About.jsx).
// The "Who We Are" / "What We Do" / "What Can We Provide" copy is
// verbatim from the former About page — nothing rewritten, nothing
// added. The "Where to Find Us" block is built only from the existing
// ContactDetails and HoursOfOperation constants.
const AboutSection = () => (
    <>
        {/* Who We Are */}
        <section id="who">
        <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
            Who We Are:
        </Typography>
        <Paper elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Located in the heart of Allenhurst, NJ, Allenhurst Dry Cleaners has been a cornerstone of the community for over 40 years. What began as a simple storefront for basic dry cleaning has evolved into a comprehensive multi-service production plant.
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Our commitment to excellence is reflected in our use of all organic solvents, ensuring a deep and thorough cleaning that revitalizes both old and new fabrics, textiles, and clothing. We pride ourselves on our rich history and our dedication to providing top-notch services to our valued customers.
                </Typography>
            </Box>
        </Paper>
        </section>

        {/* What We Do: Section */}
        <section id="what">
        <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
            What We Do:
        </Typography>
        <Paper elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    At Allenhurst Dry Cleaners, we specialize in a variety of services tailored to meet your needs:
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Laundry Services for Men’s Button-Down Shirts: We offer specialized laundry services exclusively for men’s button-down shirts. Each shirt is machine washed using high-quality detergents that effectively remove stains and odors while preserving the fabric’s integrity. After washing, the shirts are machine pressed to achieve a crisp and polished appearance. Our typical turnaround time for this service is two to three days, ensuring your shirts are ready when you need them.
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Tailoring Services: Our expert tailoring services cater to a wide range of clothing and textile materials. Whether you need hemming, letting out or lengthening, adjusting side seams, sleeves, tapering, waist adjustments, cuffs or removal of cuffs, or even adding bra cups, our skilled tailors can handle it all. We ensure that your garments fit perfectly and look their best.
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Packaging and Protection: Every order is meticulously packaged in travel-safe blue plastic wrap to protect your clothes from the elements when leaving the store. This packaging also guards against dust buildup and potential moth damage in closets, keeping your garments in pristine condition. Additionally, the bags help maintain the pressing of clothes during travel. For those looking to declutter, we offer hanger recycling services as well.
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Specialty Services: We also provide specialized cleaning services for leather, fur, and bridal garments. Our leather cleaning process uses natural or synthetic substances to remove dirt and grime, while our fur cleaning service conditions the leather and frees the fur of dust particles, enhancing its longevity and sheen. Our bridal gown preservation service employs special cleaning and packaging techniques to ensure your wedding dress remains a cherished keepsake. For the most up-to-date details on these services and their turnaround times, please inquire in-store.
                </Typography>
            </Box>
        </Paper>
        </section>

        {/* What Can We Provide: Section */}
        <section id="provide">
        <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
            What Can We Provide:
        </Typography>
        <Paper elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
            <Grid2 container spacing={2} display={'flex'} justifyContent={'center'} alignContent={'center'}>
                {AboutTileDetails.map((tile, index) => (
                    <Grid2 item key={index} xs={6} sm={4} md={3} lg={3} xl={3}>
                        <Tile
                            frontText={tile.frontText}
                            backText={tile.backText}
                            backgroundImage={tile.backgroundImage}
                            reverse={index % 2 === 1} // Apply reverse class to every other tile
                        />
                    </Grid2>
                ))}
            </Grid2>
        </Paper>
        </section>

        {/* Where to Find Us: Section */}
        <section id="where">
        <Typography variant="h4" sx={{ padding: 2, marginTop: 2, marginBottom: 2, textAlign: 'center' }}>
            Where to Find Us:
        </Typography>
        <Paper elevation={3} sx={{ padding: 2, marginBottom: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    {ContactDetails.address}
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
                <Typography variant="body1" sx={{ marginBottom: 2 }}>
                    Phone:{' '}
                    <Link href={`tel:${ContactDetails.phone}`}>{ContactDetails.phone}</Link>
                    {' · '}
                    <Link href={`mailto:${ContactDetails.email}`}>{ContactDetails.email}</Link>
                </Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" gutterBottom sx={{ textAlign: 'center' }}>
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
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: 'center' }}>
                Alterations: Monday–Saturday, 10:00 AM – 3:00 PM
                <br />
                <i>Subject to seasonal changes</i>
            </Typography>
        </Paper>
        </section>
    </>
);

export default AboutSection;
