// Dependencies
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Button, Box } from '@mui/material';

// Utils
import { logEvent } from '../utils/Ganalytics';

// In page order: Home, Services, About, Contact. Home/Services/Contact
// are anchor links to sections on the home page; About is its own page.
const sections = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'services', label: 'Services', to: '/#services' },
    { id: 'about', label: 'About', to: '/about' },
    { id: 'visit', label: 'Contact', to: '/#visit' },
];

const NavMenu = ({ onClick, activeSection }) => {
    const handleClick = (section) => {
        // Anchor links log a section navigation; the About page visit is
        // logged by the page-view call on route change (see App.jsx).
        if (section.id !== 'about') {
            logEvent('Navigation', 'Go to section', section.id);
        }
        if (onClick) onClick();
    };

    return (
        <>
            <Box>
                {sections.map((section) => {
                    const isActive = activeSection === section.id;
                    return (
                        <Button
                            key={section.id}
                            color="inherit"
                            component={RouterLink}
                            to={section.to}
                            onClick={() => handleClick(section)}
                            aria-current={isActive ? 'true' : undefined}
                            sx={{
                                fontWeight: isActive ? 700 : 400,
                                borderRadius: 0,
                                borderBottom: '2px solid',
                                borderColor: isActive ? 'primary.main' : 'transparent',
                            }}
                        >
                            {section.label}
                        </Button>
                    );
                })}
            </Box>
        </>
    );
};

export default NavMenu;
