// Dependencies
import { Link as RouterLink, useLocation } from 'react-router-dom';

// MUI Components
import { Button, Box } from '@mui/material';

// Utils
import { logEvent } from '../utils/Ganalytics';

// Home page: anchor links to sections on the home page. On the About
// page the navbar switches to the About page's own sections instead.
const homeSections = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'services', label: 'Services', to: '/#services' },
    { id: 'visit', label: 'Contact', to: '/#visit' },
];

const aboutSections = [
    { id: 'who', label: 'Who', to: '/about#who' },
    { id: 'what', label: 'What', to: '/about#what' },
    { id: 'where', label: 'Where', to: '/about#where' },
];

const NavMenu = ({ onClick, activeSection }) => {
    const location = useLocation();
    const sections = location.pathname === '/about' ? aboutSections : homeSections;

    const handleClick = (section) => {
        logEvent('Navigation', 'Go to section', section.id);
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
