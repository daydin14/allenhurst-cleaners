// Dependencies
import { Link as RouterLink } from 'react-router-dom';

// MUI Components
import { Button, Box } from '@mui/material';

// Utils
import { logEvent } from '../utils/Ganalytics';

const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'visit', label: 'Contact' },
];

const NavMenu = ({ onClick }) => {
    const handleClick = (section) => {
        logEvent('Navigation', 'Go to section', section.id);
        if (onClick) onClick();
    };

    return (
        <>
            <Box>
                {sections.map((section) => (
                    <Button
                        key={section.id}
                        color="inherit"
                        component={RouterLink}
                        to={`/#${section.id}`}
                        onClick={() => handleClick(section)}
                    >
                        {section.label}
                    </Button>
                ))}
            </Box>
        </>
    );
};

export default NavMenu;
