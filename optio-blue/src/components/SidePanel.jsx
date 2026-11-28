import { Link } from 'react-router-dom';

// MUI Components
import { Drawer, IconButton, List, ListItem, ListItemText } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

// Hooks
import useIsMobile from '../hooks/useIsMobile';

// Contexts
import { useSidePanel } from '../contexts/SidePanelContext';

// Components
import ThemeSwitcher from './ThemeSwitcher';

// Utils
import { logEvent } from '../utils/Ganalytics';

const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'visit', label: 'Contact' },
];

const SidePanel = () => {
    const { isSidePanelOpen, closeSidePanel } = useSidePanel();
    const isMobile = useIsMobile();

    const handleLinkClick = (section) => {
        closeSidePanel();
        logEvent('Navigation', 'Go to section', section.id);
    };

    const handleCloseButtonClick = () => {
        closeSidePanel();
        logEvent('SidePanel', 'Close Button Click', 'Close Side Panel');
    };

    return (
        <Drawer anchor="left" open={isSidePanelOpen} onClose={handleCloseButtonClick}>
            <div className="side-panel">
                <div className={isMobile ? "side-panel-header-mobile" : "side-panel-header"}>
                    {!isMobile && <ThemeSwitcher />} &emsp;
                    <IconButton onClick={handleCloseButtonClick} className="close-button">
                        <CloseIcon />
                    </IconButton>
                </div>
                <List>
                    {sections.map((section) => (
                        <ListItem
                            key={section.id}
                            button
                            component={Link}
                            to={`/#${section.id}`}
                            onClick={() => handleLinkClick(section)}
                            sx={{
                                color: 'text.primary',
                                textAlign: 'center',
                                '&:hover': {
                                    backgroundColor: (theme) =>
                                        theme.palette.mode === 'light'
                                            ? theme.palette.grey[300]
                                            : theme.palette.grey[700],
                                },
                            }}
                        >
                            <ListItemText primary={section.label} />
                        </ListItem>
                    ))}
                    {/* {import.meta.env.DEV && (
                        <>
                            <ListItem
                                button
                                component={Link}
                                to="/reviews"
                                onClick={() => handleLinkClick({ id: 'reviews', label: 'Reviews' })}
                                sx={{
                                    color: 'text.primary',
                                    textAlign: 'center',
                                    '&:hover': {
                                        backgroundColor: (theme) =>
                                            theme.palette.mode === 'light'
                                                ? theme.palette.grey[300]
                                                : theme.palette.grey[700],
                                    },
                                }}
                            >
                                <ListItemText primary="Reviews" />
                            </ListItem>
                            <ListItem
                                button
                                component={Link}
                                to="/sandbox"
                                onClick={() => handleLinkClick({ id: 'sandbox', label: 'Sandbox' })}
                                sx={{
                                    color: 'text.primary',
                                    textAlign: 'center',
                                    '&:hover': {
                                        backgroundColor: (theme) =>
                                            theme.palette.mode === 'light'
                                                ? theme.palette.grey[300]
                                                : theme.palette.grey[700],
                                    },
                                }}
                            >
                                <ListItemText primary="Sandbox" />
                            </ListItem>
                        </>
                    )} */}
                </List>
            </div>
        </Drawer>
    );
};

export default SidePanel;
