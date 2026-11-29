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

// The drawer links: Home (anchor to the home page) and About (its own
// page).
const pages = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'about', label: 'About', to: '/about' },
];

const SidePanel = () => {
    const { isSidePanelOpen, closeSidePanel } = useSidePanel();
    const isMobile = useIsMobile();

    const handleLinkClick = (page) => {
        closeSidePanel();
        // The Home anchor logs a section navigation; the About page visit
        // is logged by the page-view call on route change (see App.jsx).
        if (page.id !== 'about') {
            logEvent('Navigation', 'Go to section', page.id);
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
                    <ThemeSwitcher /> &emsp;
                    <IconButton onClick={handleCloseButtonClick} className="close-button">
                        <CloseIcon />
                    </IconButton>
                </div>
                <List>
                    {pages.map((page) => (
                        <ListItem
                            key={page.id}
                            button
                            component={Link}
                            to={page.to}
                            onClick={() => handleLinkClick(page)}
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
                            <ListItemText primary={page.label} />
                        </ListItem>
                    ))}
                </List>
            </div>
        </Drawer>
    );
};

export default SidePanel;
