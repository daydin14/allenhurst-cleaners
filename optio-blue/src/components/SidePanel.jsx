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

// In page order: Home, Services, About, Contact. Home/Services/Contact
// are anchor links to sections on the home page; About is its own page.
const sections = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'services', label: 'Services', to: '/#services' },
    { id: 'about', label: 'About', to: '/about' },
    { id: 'visit', label: 'Contact', to: '/#visit' },
];

const SidePanel = () => {
    const { isSidePanelOpen, closeSidePanel } = useSidePanel();
    const isMobile = useIsMobile();

    const handleLinkClick = (section) => {
        closeSidePanel();
        // Anchor links log a section navigation; the About page visit is
        // logged by the page-view call on route change (see App.jsx).
        if (section.id !== 'about') {
            logEvent('Navigation', 'Go to section', section.id);
        }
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
                            to={section.to}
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
                </List>
            </div>
        </Drawer>
    );
};

export default SidePanel;
